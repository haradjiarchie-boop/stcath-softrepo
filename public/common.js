// Shared browser helper, loaded by every page except sign-in. It supplies the design,
// safe display helpers, server requests, and the navigation menu used throughout the site.
const CSS = `:root{color-scheme:light;--forest:#123d31;--green:#176b4a;--leaf:#2c8b61;--mint:#e4f2e9;--ink:#1d2c25;--muted:#687970;--line:#dce7df;--paper:#f4f8f4}*{box-sizing:border-box}body{margin:0;font:15px/1.5 'Trebuchet MS',Verdana,sans-serif;background:var(--paper);color:var(--ink);display:flex;min-height:100vh}#nav{width:248px;flex:none;min-height:100vh;background:var(--forest);color:#f3fff5;padding:22px 16px;box-sizing:border-box}#nav .brand{display:flex;align-items:center;gap:11px;padding:4px 10px 20px;border-bottom:1px solid #ffffff26;margin-bottom:15px}#nav .brand img{width:46px;height:46px;object-fit:contain;flex:none}#nav .brand strong{display:block;font-size:14px;line-height:1.25}#nav .brand small{color:#afd1bc}#nav a{display:block;color:#e0f0e4;padding:9px 11px;margin:3px 0;text-decoration:none;border-radius:5px}#nav a:hover,#nav a.active{background:#ffffff1b;color:#fff}#nav .logout{margin-top:18px;color:#cbe2d1}main{flex:1;padding:28px 34px;overflow-x:auto;max-width:1500px}h1,h2,h3{color:var(--forest);margin-top:0}h1{font-size:27px;margin-bottom:5px}h2{font-size:22px}h3{font-size:17px}.subhead{color:var(--muted);margin:0 0 22px}.card{background:#fff;border:1px solid var(--line);border-radius:6px;padding:17px;margin:0 0 15px;box-shadow:0 2px 8px #173a2810}.cards{display:flex;gap:13px;flex-wrap:wrap}.cards .card{flex:1;min-width:155px}.metric{font-size:28px;font-weight:700;color:var(--green)}table{border-collapse:collapse;width:100%;background:#fff}td,th{border-bottom:1px solid var(--line);padding:10px 9px;text-align:left;vertical-align:top}th{font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.04em;background:#f7faf7}button,.button{background:var(--green);color:#fff;border:0;border-radius:4px;padding:9px 13px;cursor:pointer;margin:3px 3px 3px 0;font:inherit}button:hover,.button:hover{background:var(--forest)}button.secondary{background:#eaf3ed;color:var(--forest)}button.danger{background:#a84036}input,select,textarea{padding:9px;margin:4px 5px 6px 0;border:1px solid #bdcec2;border-radius:4px;font:inherit;max-width:100%}textarea{min-width:min(340px,100%)}label{font-size:13px;font-weight:600;color:#355344}.field{display:inline-grid;gap:3px;margin:4px 9px 7px 0;vertical-align:top}.badge{display:inline-block;padding:3px 8px;border-radius:12px;background:var(--mint);color:#18553b;font-size:12px;font-weight:700}.err{color:#a52a24}.notice{padding:10px 12px;background:#fff4d9;border-left:3px solid #c6922a;margin:8px 0}.muted{color:var(--muted)}.toolbar{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}.empty{padding:20px;color:var(--muted);text-align:center}.search-box{padding:8px 12px;border:1px solid #bdcec2;border-radius:20px;width:240px;font-size:13px;margin-bottom:10px}@media(max-width:760px){body{display:block}#nav{width:100%;min-height:0;padding:12px}#nav .brand{padding:5px 8px 10px;margin-bottom:8px}#nav .brand img{width:40px;height:40px}#nav a{display:inline-block;padding:7px 9px;margin:2px}main{padding:20px 13px}.cards .card{min-width:calc(50% - 10px)}}`;
const RESPONSIVE_CSS = `
#nav{position:sticky;top:0;align-self:flex-start;height:100vh;overflow-y:auto;overscroll-behavior:contain}
#nav .nav-toggle{display:none}
main{min-width:0;width:100%;overflow-x:hidden}
#box,.card,.cards{min-width:0}
table{display:block;width:100%;max-width:100%;overflow-x:auto;overscroll-behavior-inline:contain}
td,th{overflow-wrap:anywhere}
img,video,canvas{max-width:100%}
input,select,textarea,button{max-width:100%}
button,.button,#nav a{min-height:42px;touch-action:manipulation}
@media(max-width:1024px) and (min-width:761px){
  #nav{width:220px;padding:18px 12px}
  #nav .brand{gap:8px;padding-inline:5px}
  #nav .brand strong{font-size:13px}
  main{padding:24px 20px}
}
@media(max-width:760px){
  body{display:flex;flex-direction:column}
  #nav{position:relative;width:100%;height:auto;min-height:0;overflow:visible;padding:10px 12px}
  #nav .brand{padding:4px 6px 10px;margin-bottom:8px}
  #nav .brand img{width:48px;height:48px}
  #nav .nav-user{padding:4px 6px 8px!important}
  #nav .nav-toggle{display:flex;justify-content:space-between;align-items:center;width:100%;margin:2px 0;padding:8px 10px;background:#ffffff1b;color:#fff;text-align:left}
  #nav .nav-links{display:none;flex-wrap:wrap;gap:4px;padding-top:8px}
  #nav .nav-links.open{display:flex}
  #nav .nav-links a{display:inline-flex;align-items:center;flex:1 1 calc(50% - 4px);margin:0;padding:7px 10px;white-space:normal}
  #nav .logout{margin-top:4px}
  main{width:100%;max-width:none;padding:20px 14px}
  .cards{gap:10px}
  .cards .card{min-width:calc(50% - 5px)}
  .card{padding:14px}
  .toolbar{align-items:flex-start}
  .search-box{width:min(100%,320px)}
  .field{display:grid;width:100%;margin:7px 0}
  .field input,.field select,.field textarea{width:100%}
  textarea{min-width:0}
  table{font-size:14px}
  td,th{min-width:84px;padding:8px 7px}
}
@media(max-width:420px){
  #nav{padding:8px}
  #nav .brand img{width:44px;height:44px}
  #nav .nav-links a{font-size:13px;padding:6px 8px;min-height:40px}
  main{padding:16px 10px}
  h1{font-size:23px}
  h2{font-size:20px}
  .cards .card{min-width:100%}
  .card{padding:12px}
  button,.button{min-height:44px}
}
@media(hover:none){button,.button,#nav a{min-height:44px}}
`;
const SITE_FOOTER_CSS = `.site-footer{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px 22px;margin-top:32px;padding:20px 4px 4px;border-top:1px solid var(--line);color:var(--muted);font-size:13px}.site-footer strong{color:var(--forest)}.site-footer address{font-style:normal}.site-footer a{color:inherit;overflow-wrap:anywhere}`;
const SITE_FOOTER = `<footer class="site-footer"><div><strong>Campus</strong><br>202 Sto. Rosario St., Mapulang Lupa, Valenzuela City, Metro Manila, Philippines<br><a href="https://www.sccvofficial.com/" target="_blank" rel="noopener noreferrer">www.sccvofficial.com</a></div><div><strong>Telephone</strong><br><a href="tel:+63234431860">(02) 3443 1860</a></div><div><strong>Email</strong><br><a href="mailto:st.catherinecollegeofvalenzuela@yahoo.com">st.catherinecollegeofvalenzuela@yahoo.com</a></div><div><strong>© 2026 St. Catherine College of Valenzuela, Inc.</strong> All rights reserved.<br><a href="/privacy.html">Privacy Policy</a> &middot; <a href="/terms.html">Terms of Service</a></div></footer>`;

// The login page saves this JSON user profile here; no value means the person is signed out.
const user = JSON.parse(localStorage.user || 'null');   // saved at login

// api('path', 'POST', {data}) sends a request to the backend and returns its JSON reply.
async function api(path, method = 'GET', body) {
  const r = await fetch('/api/' + path, { method, headers: { 'Content-Type': 'application/json', token: localStorage.token || '' },
    body: body ? JSON.stringify(body) : undefined });
  const text = await r.text();
  let data;
  try { data = text ? JSON.parse(text) : null; }
  catch { throw { error: `The server returned an invalid response for /api/${path} (HTTP ${r.status}). Check the server log.` }; }
  if (!r.ok) throw data || { error: `The request failed with HTTP ${r.status}.` };
  if (data === null) throw { error: `The server returned an empty response for /api/${path} (HTTP ${r.status}). Check that the app and MongoDB are running.` };
  return data;
}

// Escape user-provided text before placing it in HTML, reducing accidental/bad markup.
const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

// Color-coded status badge
const badge = (s) => {
  const str = String(s ?? '');
  let style = '';
  if (['Passed', 'Approved', 'Finalized', 'Ready', 'Ready for Claiming', 'Released', 'Sent', 'Sent to parent email', 'Delivered to local demo inbox'].includes(str)) {
    style = 'background:#d4edda;color:#155724;border:1px solid #c3e6cb;';
  } else if (['Failed', 'Rejected', 'Absent', 'For Correction'].includes(str)) {
    style = 'background:#f8d7da;color:#721c24;border:1px solid #f5c6cb;';
  } else if (['Pending Review', 'Processing', 'Pending', 'Resubmitted'].includes(str)) {
    style = 'background:#fff3cd;color:#856404;border:1px solid #ffeeba;';
  } else if (['Substitute assigned', 'Submitted'].includes(str)) {
    style = 'background:#cce5ff;color:#004085;border:1px solid #b8daff;';
  }
  return `<span class="badge" style="${style}">${esc(str)}</span>`;
};

// init('Page title'): send signed-out visitors to login; otherwise build the shared menu.
function init(title) {
  if (!user) { location = 'index.html'; return; }
  document.title = `${title} | St. Catherine College Portal`;
  document.head.insertAdjacentHTML('beforeend', '<link rel="icon" href="/school-logo.webp" type="image/webp"><style>' + CSS + RESPONSIVE_CSS + SITE_FOOTER_CSS + '#nav .brand img{width:60px;height:60px}@media(max-width:760px){#nav .brand img{width:48px;height:48px}}</style><meta name=viewport content="width=device-width,initial-scale=1">');
  const links = [['dashboard.html', 'Dashboard'], ['grades.html', 'Grades'], ['schedule.html', 'Class schedule'], ['announcements.html', 'Announcements'], ['privacy.html', 'Privacy Policy'], ['terms.html', 'Terms of Service']];
  if (['admin', 'adviser', 'student', 'parent'].includes(user.role)) links.push(['reports.html', 'Report cards']);
  if (['admin', 'adviser', 'student', 'parent'].includes(user.role)) links.push(['requests.html', 'Document requests']);
  if (['admin', 'adviser', 'student', 'parent'].includes(user.role)) links.push(['documents.html', 'Document tracking']);
  if (user.role === 'admin') links.push(['levels.html', 'Grade levels & sections'], ['students.html', 'Students'], ['admin.html', 'Administration']);
  document.getElementById('nav').innerHTML = `<div class="brand"><img src="school-logo.webp" alt="St. Catherine College logo"><strong>St. Catherine College Portal</strong></div><div class="nav-user" style="padding:8px 10px 12px"><b>${esc(user.name)}</b><br><small>${esc(user.role)}</small></div><button class="nav-toggle" type="button" aria-expanded="false" aria-controls="navLinks">Menu</button><div class="nav-links" id="navLinks">` +
    links.map(([href, label]) => `<a href="${href}"${location.pathname.endsWith(href) ? ' class="active"' : ''}>${label}</a>`).join('') + '<a class="logout" href="#" onclick="logout();return false">Sign out</a></div>';
  const navToggle = document.querySelector('.nav-toggle'), navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navLinks.classList.toggle('open', !expanded);
  });
  document.getElementById('title').textContent = title;
  document.querySelector('main').insertAdjacentHTML('beforeend', SITE_FOOTER);
}

// Clear saved login details and notify server to invalidate session
async function logout() {
  if (confirm('Log out?')) {
    try { await api('logout', 'POST'); } catch (e) {}
    localStorage.clear();
    location = 'index.html';
  }
}

// Reusable live search filter for tables
function makeTableSearchable(inputId, tableSelector) {
  const input = document.getElementById(inputId);
  if (!input) return;
  input.addEventListener('input', () => {
    const q = input.value.toLowerCase().trim();
    document.querySelectorAll(`${tableSelector} tbody tr`).forEach(tr => {
      tr.style.display = (!q || tr.textContent.toLowerCase().includes(q)) ? '' : 'none';
    });
  });
}
