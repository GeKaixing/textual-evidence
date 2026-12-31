/* 文象 · 用户自备 Supabase 云端同步（只存文稿与用户 Skill）
 * 内置模板与规范留在本地 Skill 中，不入库。
 * 所有凭据仅存内存，关闭面板即清空，不写 localStorage、不经过任何代理。
 */
(function () {
  "use strict";

  let cloud = null; // { url, anonKey, token }

  function connect({ url, anonKey, token }) {
    const cleanUrl = String(url || "").trim().replace(/\/+$/, "");
    const cleanKey = String(anonKey || "").trim();
    const cleanToken = String(token || "").trim();
    if (!/^https?:\/\/[^\s]+$/.test(cleanUrl)) throw new Error("Supabase URL 格式不正确");
    if (!cleanKey) throw new Error("请填写 Supabase anon key");
    if (!cleanToken) throw new Error("请填写登录用户的 access token（读写需要）");
    cloud = { url: cleanUrl, anonKey: cleanKey, token: cleanToken };
    return cloud;
  }

  function disconnect() {
    cloud = null;
  }

  function isConnected() {
    return Boolean(cloud);
  }

  function requireCloud() {
    if (!cloud) throw new Error("请先连接自己的 Supabase");
    return cloud;
  }

  async function request(path, { method = "GET", body, prefer } = {}) {
    const c = requireCloud();
    const headers = {
      apikey: c.anonKey,
      Authorization: "Bearer " + c.token,
      Accept: "application/json",
    };
    if (body !== undefined) headers["Content-Type"] = "application/json";
    if (prefer) headers["Prefer"] = prefer;
    const res = await fetch(`${c.url}/rest/v1/${path}`, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined });
    const text = await res.text();
    if (!res.ok) throw new Error(`云端请求失败 ${res.status}：${text.slice(0, 300)}`);
    return text ? JSON.parse(text) : null;
  }

  function listDocs() {
    return request("wtp_documents?select=id,title,mode,template,topic,created_at&order=created_at.desc&limit=50");
  }

  function saveDoc(doc) {
    return request("wtp_documents", {
      method: "POST",
      body: [{
        title: doc.title || null,
        mode: doc.mode || null,
        template: doc.template || null,
        topic: doc.topic || null,
        content: doc.content,
      }],
    });
  }

  async function getDoc(id) {
    const rows = await request(`wtp_documents?select=title,content&id=eq.${encodeURIComponent(id)}`);
    if (!rows || !rows.length) throw new Error("未找到云端文稿");
    return rows[0];
  }

  function listSkills() {
    return request("wtp_skills?select=slug,name,version,updated_at&order=updated_at.desc&limit=50");
  }

  function saveSkill(skill) {
    const slug = String(skill.slug || "default").trim();
    if (!/^[a-zA-Z0-9_.-]+$/.test(slug)) throw new Error("Skill slug 只能包含字母、数字、下划线、短横线和点");
    return request("wtp_skills", {
      method: "POST",
      body: [{ slug, name: skill.name || null, body: skill.body, updated_at: new Date().toISOString() }],
      prefer: "resolution=merge-duplicates",
    });
  }

  async function getSkill(slug) {
    const rows = await request(`wtp_skills?select=body&slug=eq.${encodeURIComponent(String(slug || "default").trim())}`);
    if (!rows || !rows.length) throw new Error("未找到云端 Skill");
    return rows[0].body;
  }

  window.WTP_AI_CLOUD = {
    connect, disconnect, isConnected,
    listDocs, saveDoc, getDoc,
    listSkills, saveSkill, getSkill,
  };
})();
