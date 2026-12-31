/* 文象 · AI 生成（Agent Studio）
 * 全 BYO：用户自备 OpenAI 兼容 API URL 与 Key，Key 仅存内存、不落盘、不经任何代理。
 * 生成结果直接写入 #contentInput，沿用文象原有排版预览与导出。
 */
(function () {
  "use strict";

  const PRESETS = window.WTP_AI_PRESETS || { templates: {}, references: {} };
  const $ = (id) => document.getElementById(id);
  const DEFAULT_RSS = [
    { name: "futurism", url: "https://futurism.com/feed" },
    { name: "futurity", url: "https://www.futurity.org/feed/" },
    { name: "nbf", url: "https://www.nextbigfuture.com/feed" },
  ];
  const RSS_STORAGE_KEY = "wtp_ai_rss_sources"; // 仅保存公开 RSS 地址，绝不保存 API Key

  let rssSources = [];
  let apiKey = "";     // 仅内存，关闭面板即清空
  let controller = null;
  let proxyReady = null;

  function setStatus(text, kind) {
    const el = $("aiStatus");
    el.textContent = text || "";
    el.className = "ai-studio-status" + (kind ? " " + kind : "");
  }

  function openStudio() {
    $("aiStudioModal").hidden = false;
    const tpl = $("aiTemplate");
    if (!tpl.options.length) {
      Object.keys(PRESETS.templates).forEach((key) => {
        const opt = document.createElement("option");
        opt.value = key;
        opt.textContent = PRESETS.templates[key].label;
        tpl.appendChild(opt);
      });
    }
    rssSources = loadRssSources();
    renderRssSources();
    detectProxy();
  }

  function closeStudio() {
    $("aiStudioModal").hidden = true;
    apiKey = "";
    $("aiApiKey").value = "";
    window.WTP_AI_CLOUD?.disconnect();
    for (const id of ["aiCloudKey", "aiCloudToken"]) $(id).value = "";
    cloudStatus("");
    if (controller) { controller.abort(); controller = null; setBusy(false); }
    setStatus("");
  }

  function cloudStatus(text, kind) {
    const el = $("aiCloudStatus");
    el.textContent = text || "";
    el.className = "ai-studio-status" + (kind ? " " + kind : "");
  }

  function setBusy(on) {
    $("aiGenerateBtn").disabled = on;
    $("aiFetchRssBtn").disabled = on;
    $("aiCancelBtn").hidden = !on;
  }

  async function detectProxy() {
    const input = $("aiProxy");
    if (input.value.trim()) return input.value.trim().replace(/\/+$/, "");
    if (proxyReady !== null) {
      if (proxyReady) input.value = location.origin + "/api/proxy?url=";
      return proxyReady ? input.value : "";
    }
    try {
      const r = await fetch("/api/proxy?url=");
      proxyReady = r.status === 400;
    } catch { proxyReady = false; }
    if (proxyReady) input.value = location.origin + "/api/proxy?url=";
    return proxyReady ? input.value : "";
  }

  function buildSystemPrompt(key, withFuturism, cloudSkill) {
    const tpl = PRESETS.templates[key];
    if (!tpl) throw new Error("未知模板：" + key);
    const refList = [...(tpl.refs || [])];
    if (withFuturism && !refList.includes("references/futurism_rewrite.md")) {
      refList.unshift("references/futurism_rewrite.md");
    }
    const refs = refList.map((rel) => `## ${rel}\n${PRESETS.references[rel] || ""}`).join("\n\n");
    const parts = [
      "# 角色与总约束",
      "你是「文象（Textual Evidence）」的内容生成助手。严格依据下面的规范文档与标准模板输出内容。",
      "只输出最终 Markdown 正文，不要输出任何解释、前言、代码块围栏或 YAML frontmatter。",
      "事实、数字、来源必须有依据；没有依据就不要编造。语言简洁、克制、信息密度高。",
      "",
      "# 规范文档",
      refs,
      "",
      `# 标准模板：${tpl.label}`,
      tpl.body,
    ];
    if (cloudSkill) parts.push("", "# 用户 Skill（用户自备云端）", cloudSkill);
    return parts.join("\n\n");
  }

  function cleanOutput(text) {
    let s = String(text || "").trim();
    s = s.replace(/^```(?:markdown|md)?\s*\n/i, "").replace(/\n```\s*$/, "").trim();
    s = s.replace(/^---\n[\s\S]*?\n---\n+/, "").trim();
    return s;
  }

  function switchAppMode(mode) {
    const btn = document.querySelector(`.mode-switch [data-app-mode="${mode}"]`);
    if (btn && !btn.classList.contains("active")) btn.click();
  }

  async function generate() {
    const key = $("aiApiKey").value.trim();
    if (!key) { setStatus("请填写 API Key（仅内存使用）", "err"); $("aiApiKey").focus(); return; }
    apiKey = key;
    const baseUrl = $("aiBaseUrl").value.trim().replace(/\/+$/, "");
    const model = $("aiModel").value.trim();
    const topic = $("aiTopic").value.trim();
    const material = $("aiMaterial").value.trim();
    const tplKey = $("aiTemplate").value;
    if (!baseUrl || !model) { setStatus("请填写 API URL 与模型", "err"); return; }
    if (!topic && !material) { setStatus("请填写主题或参考素材", "err"); return; }

    const userContent = [
      topic ? `主题：${topic}` : "",
      material ? `\n参考素材：\n${material}` : "",
    ].join("\n").trim();

    setBusy(true);
    setStatus("正在生成…");
    controller = new AbortController();
    try {
      const resp = await fetch(baseUrl + "/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + apiKey },
        body: JSON.stringify({
          model,
          temperature: 0.7,
          messages: [
            { role: "system", content: buildSystemPrompt(
              tplKey,
              $("aiFuturismRules").checked,
              $("aiUseCloudSkill").checked ? $("aiCloudSkillBody").value.trim() : ""
            ) },
            { role: "user", content: userContent },
          ],
        }),
        signal: controller.signal,
      });
      if (!resp.ok) {
        let detail = "";
        try { detail = (await resp.json())?.error?.message || ""; } catch {}
        throw new Error(`HTTP ${resp.status}${detail ? "：" + detail : ""}`);
      }
      const data = await resp.json();
      const text = cleanOutput(data?.choices?.[0]?.message?.content);
      if (!text) throw new Error("模型返回内容为空");

      // 内置说明书项目为只读且禁用模式按钮；生成前自动新建项目，确保可切换模式并渲染
      if (document.body.dataset.guideReadonly === "true") $("newProjectBtn").click();
      switchAppMode(PRESETS.templates[tplKey].mode || "cards");
      const editor = $("contentInput");
      const mode = $("aiInsertMode").value;
      editor.value = mode === "append" ? (editor.value.trimEnd() + "\n\n" + text) : text;
      editor.dispatchEvent(new Event("input", { bubbles: true }));
      setStatus(`已生成并填入编辑区（${PRESETS.templates[tplKey].label}）`, "ok");
    } catch (err) {
      if (err.name === "AbortError") setStatus("已中止", "warn");
      else if (err instanceof TypeError) {
        setStatus("请求失败：接口不允许浏览器直连（CORS）或 URL 有误，请换用支持 CORS 的接口", "err");
      } else setStatus("生成失败：" + err.message, "err");
    } finally {
      controller = null;
      setBusy(false);
    }
  }

  function parseRss(xml) {
    const doc = new DOMParser().parseFromString(xml, "text/xml");
    return Array.from(doc.querySelectorAll("item")).slice(0, 10).map((item) => {
      const pick = (tag) => item.getElementsByTagName(tag)[0]?.textContent?.trim() || "";
      const raw = pick("content:encoded") || pick("description");
      const plain = raw.replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " ").trim();
      return {
        title: pick("title"),
        link: pick("link"),
        summary: plain.slice(0, 260),
        body: plain.slice(0, 4000),
      };
    });
  }

  function loadRssSources() {
    try {
      const saved = JSON.parse(localStorage.getItem(RSS_STORAGE_KEY) || "null");
      if (Array.isArray(saved) && saved.length) {
        return saved
          .filter((s) => s && typeof s.url === "string")
          .map((s) => ({ name: String(s.name || ""), url: s.url.trim() }));
      }
    } catch {}
    return DEFAULT_RSS.map((s) => ({ ...s }));
  }

  function saveRssSources() {
    try {
      localStorage.setItem(RSS_STORAGE_KEY, JSON.stringify(rssSources));
    } catch {}
  }

  function renderRssSources() {
    const root = $("aiRssSources");
    root.innerHTML = "";
    rssSources.forEach((src, idx) => {
      const row = document.createElement("div");
      row.className = "ai-rss-source-row";

      const name = document.createElement("input");
      name.type = "text";
      name.className = "ai-rss-name";
      name.value = src.name;
      name.placeholder = "名称";
      name.setAttribute("aria-label", "RSS 源名称");

      const url = document.createElement("input");
      url.type = "url";
      url.className = "ai-rss-url";
      url.value = src.url;
      url.placeholder = "https://example.com/feed";
      url.setAttribute("aria-label", "RSS 地址");

      const sync = () => {
        rssSources[idx] = { name: name.value.trim(), url: url.value.trim() };
        saveRssSources();
      };
      name.addEventListener("input", sync);
      url.addEventListener("input", sync);

      const del = document.createElement("button");
      del.type = "button";
      del.className = "icon-button ghost ai-rss-del";
      del.title = "删除该源";
      del.setAttribute("aria-label", "删除该源");
      del.textContent = "×";
      del.addEventListener("click", () => {
        rssSources.splice(idx, 1);
        saveRssSources();
        renderRssSources();
      });

      row.append(name, url, del);
      root.appendChild(row);
    });
  }

  function addRssSource() {
    rssSources.push({ name: "", url: "" });
    saveRssSources();
    renderRssSources();
    const rows = $("aiRssSources").querySelectorAll(".ai-rss-name");
    rows[rows.length - 1]?.focus();
  }

  function resetRssSources() {
    rssSources = DEFAULT_RSS.map((s) => ({ ...s }));
    saveRssSources();
    renderRssSources();
    setStatus("已恢复默认 RSS 源", "ok");
  }

  async function fetchRss() {
    const sources = rssSources.filter((s) => s.url.trim());
    if (!sources.length) {
      setStatus("请先添加至少一个 RSS 地址", "warn");
      return;
    }
    const bad = sources.find((s) => !/^https?:\/\//i.test(s.url));
    if (bad) { setStatus("RSS 地址必须以 http:// 或 https:// 开头：" + bad.url, "err"); return; }

    const proxy = await detectProxy();
    if (!proxy) {
      setStatus("当前环境无同源代理；可填自备代理前缀（如 https://proxy.cors.dev/?url=），或直接粘贴素材", "warn");
      return;
    }
    setBusy(true);
    setStatus(`正在抓取 ${sources.length} 个 RSS 源…`);
    const root = $("aiRssList");
    root.innerHTML = "";
    let total = 0;
    let failed = 0;
    try {
      for (const src of sources) {
        const labelName = src.name || new URL(src.url).hostname;
        let xml = "";
        try {
          const r = await fetch(proxy + encodeURIComponent(src.url));
          if (!r.ok) throw new Error("HTTP " + r.status);
          xml = await r.text();
        } catch (err) {
          failed++;
          setStatus(`${labelName} 抓取失败：${err.message}`, "warn");
          continue;
        }
        const items = parseRss(xml);
        total += items.length;
        items.forEach((it) => {
          const label = document.createElement("label");
          label.className = "ai-rss-item";
          const cb = document.createElement("input");
          cb.type = "checkbox";
          cb.value = `标题：${it.title}\n原文：${it.link}\n摘要：${it.summary}` + (it.body ? `\n正文：${it.body}` : "");
          cb.dataset.source = labelName;
          const span = document.createElement("span");
          span.textContent = `[${labelName}] ${it.title}`;
          label.append(cb, span);
          root.appendChild(label);
        });
      }
      setStatus(total ? `已抓取 ${total} 条（${failed} 个源失败），勾选后可加入素材` : "未解析到条目", total ? "ok" : "warn");
    } finally {
      setBusy(false);
    }
  }

  function addSelectedRss() {
    const picked = Array.from($("aiRssList").querySelectorAll("input:checked")).map((cb) => cb.value);
    if (!picked.length) { setStatus("请先勾选条目", "warn"); return; }
    const box = $("aiMaterial");
    box.value = (box.value.trimEnd() + "\n\n" + picked.join("\n\n")).trim();
    setStatus(`已加入 ${picked.length} 条素材`, "ok");
  }

  async function refreshCloudLists() {
    const C = window.WTP_AI_CLOUD;
    const docs = await C.listDocs();
    const sel = $("aiCloudDocSelect");
    sel.innerHTML = "";
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "— 云端文稿 —";
    sel.appendChild(placeholder);
    docs.forEach((d) => {
      const opt = document.createElement("option");
      opt.value = d.id;
      opt.textContent = `${(d.title || d.topic || "未命名").slice(0, 40)} · ${String(d.created_at || "").slice(0, 16)}`;
      sel.appendChild(opt);
    });
    const skills = await C.listSkills();
    cloudStatus(`已连接：${docs.length} 篇文稿、${skills.length} 个 Skill`, "ok");
    return docs;
  }

  async function cloudConnect() {
    const C = window.WTP_AI_CLOUD;
    if (!C) { cloudStatus("云端模块未加载", "err"); return; }
    try {
      cloudStatus("连接中…");
      C.connect({ url: $("aiCloudUrl").value, anonKey: $("aiCloudKey").value, token: $("aiCloudToken").value });
      await refreshCloudLists();
    } catch (err) { cloudStatus(err.message, "err"); }
  }

  async function cloudSaveDoc() {
    const C = window.WTP_AI_CLOUD;
    try {
      const content = $("contentInput").value;
      if (!content.trim()) { cloudStatus("编辑区为空", "warn"); return; }
      const title = content.split("\n").find((l) => l.startsWith("# "))?.replace(/^#\s*/, "").trim() || "";
      const rows = await C.saveDoc({
        title,
        mode: document.body.dataset.appMode || "cards",
        template: $("aiTemplate").value,
        topic: $("aiTopic").value.trim(),
        content,
      });
      await refreshCloudLists();
      if (rows?.[0]?.id) $("aiCloudDocSelect").value = rows[0].id;
      cloudStatus("文稿已保存到云端", "ok");
    } catch (err) { cloudStatus(err.message, "err"); }
  }

  async function cloudLoadDoc() {
    const C = window.WTP_AI_CLOUD;
    const id = $("aiCloudDocSelect").value;
    if (!id) { cloudStatus("请先选择云端文稿", "warn"); return; }
    try {
      const doc = await C.getDoc(id);
      const editor = $("contentInput");
      editor.value = doc.content;
      editor.dispatchEvent(new Event("input", { bubbles: true }));
      cloudStatus("已载入云端文稿到编辑区", "ok");
    } catch (err) { cloudStatus(err.message, "err"); }
  }

  async function cloudSaveSkill() {
    const C = window.WTP_AI_CLOUD;
    try {
      const body = $("aiCloudSkillBody").value.trim();
      if (!body) { cloudStatus("Skill 内容为空", "warn"); return; }
      await C.saveSkill({ slug: $("aiCloudSkillSlug").value, body });
      await refreshCloudLists();
      cloudStatus("用户 Skill 已保存到云端", "ok");
    } catch (err) { cloudStatus(err.message, "err"); }
  }

  async function cloudLoadSkill() {
    const C = window.WTP_AI_CLOUD;
    try {
      $("aiCloudSkillBody").value = await C.getSkill($("aiCloudSkillSlug").value);
      cloudStatus("已从云端载入用户 Skill", "ok");
    } catch (err) { cloudStatus(err.message, "err"); }
  }

  function bind() {
    $("agentStudioToggleBtn").addEventListener("click", openStudio);
    $("aiStudioCloseBtn").addEventListener("click", closeStudio);
    $("aiStudioModal").addEventListener("click", (e) => {
      if (e.target === $("aiStudioModal") || e.target.hasAttribute("data-ai-close")) closeStudio();
    });
    $("aiApiKey").addEventListener("input", (e) => { apiKey = e.target.value; });
    $("aiGenerateBtn").addEventListener("click", generate);
    $("aiCancelBtn").addEventListener("click", () => controller && controller.abort());
    $("aiFetchRssBtn").addEventListener("click", fetchRss);
    $("aiAddRssBtn").addEventListener("click", addSelectedRss);
    $("aiRssAddBtn").addEventListener("click", addRssSource);
    $("aiRssResetBtn").addEventListener("click", resetRssSources);
    $("aiProxy").addEventListener("change", () => { proxyReady = null; });
    $("aiCloudConnectBtn").addEventListener("click", cloudConnect);
    $("aiCloudRefreshBtn").addEventListener("click", () => refreshCloudLists().catch((e) => cloudStatus(e.message, "err")));
    $("aiCloudSaveDocBtn").addEventListener("click", cloudSaveDoc);
    $("aiCloudLoadDocBtn").addEventListener("click", cloudLoadDoc);
    $("aiCloudSaveSkillBtn").addEventListener("click", cloudSaveSkill);
    $("aiCloudLoadSkillBtn").addEventListener("click", cloudLoadSkill);
  }

  bind();
})();
