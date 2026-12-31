// Vercel Serverless Function：同源 CORS 代理，支持用户自定义的任意公开 RSS / 图片 / 文章页
// 仅 GET、仅公网 http(s)、拒绝内网地址、单响应 ≤4 MB；可用 WTP_PROXY_ALLOWLIST 环境变量收紧域名
const MAX_BYTES = 4 * 1024 * 1024; // Vercel Hobby 响应体上限 4.5 MB
const MAX_REDIRECTS = 3;

function isPrivateOrLocalHost(host) {
  const h = host.toLowerCase().replace(/^\[|\]$/g, '');
  if (h === 'localhost' || h.endsWith('.localhost') || h.endsWith('.local') || h.endsWith('.internal')) return true;
  if (h === '::1' || h === '0.0.0.0' || h === '::') return true;
  const ipv4 = h.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4) {
    const [a, b] = [Number(ipv4[1]), Number(ipv4[2])];
    if (a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)) return true;
  }
  if (h.startsWith('fc') || h.startsWith('fd') || h.startsWith('fe80')) return true; // IPv6 ULA / link-local
  return false;
}

function allowedByEnv(host) {
  const raw = process.env.WTP_PROXY_ALLOWLIST;
  if (!raw) return true;
  return raw.split(',').map((s) => s.trim()).filter(Boolean).some((rule) => {
    try { return new RegExp(rule, 'i').test(host); } catch { return host.endsWith(rule.replace(/^\./, '')); }
  });
}

function validate(target) {
  if (!['http:', 'https:'].includes(target.protocol)) return false;
  if (isPrivateOrLocalHost(target.hostname)) return false;
  return allowedByEnv(target.hostname);
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'public, max-age=300');

  if (req.method !== 'GET') {
    res.status(405).json({ error: 'GET only' });
    return;
  }
  let raw = typeof req.query?.url === 'string' ? req.query.url : '';
  if (!raw && req.url) raw = new URL(req.url, 'http://localhost').searchParams.get('url') || '';
  let target;
  try {
    target = new URL(raw);
  } catch {
    res.status(400).json({ error: 'missing or invalid url' });
    return;
  }
  if (!validate(target)) {
    res.status(403).json({ error: 'host not allowed' });
    return;
  }

  try {
    let current = target;
    let upstream;
    for (let i = 0; i <= MAX_REDIRECTS; i++) {
      upstream = await fetch(current.toString(), {
        redirect: 'manual',
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; textual-evidence-rss/1.0)',
          Accept: '*/*',
        },
      });
      if ([301, 302, 303, 307, 308].includes(upstream.status) && upstream.headers.get('location')) {
        if (i === MAX_REDIRECTS) { res.status(413).json({ error: 'too many redirects' }); return; }
        current = new URL(upstream.headers.get('location'), current);
        if (!validate(current)) { res.status(403).json({ error: 'redirect host not allowed' }); return; }
        continue;
      }
      break;
    }
    const buf = Buffer.from(await upstream.arrayBuffer());
    if (buf.length > MAX_BYTES) {
      res.status(413).json({ error: 'response too large' });
      return;
    }
    res.status(upstream.status);
    const ct = upstream.headers.get('content-type');
    if (ct) res.setHeader('Content-Type', ct);
    res.setHeader('Content-Length', buf.length);
    res.send(buf);
  } catch (err) {
    res.status(502).json({ error: 'upstream fetch failed: ' + err.message });
  }
};
