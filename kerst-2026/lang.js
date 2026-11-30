// Language switcher: ES · EN · NL. Runs after app.js.
(function(){
  const sw = document.getElementById('langsw');
  if (!sw) return;
  const root = UI.lang === 'es' ? './' : '../';
  const langs = [['es','ES',root],['en','EN',root+'en/'],['nl','NL',root+'nl/']];
  const css = document.createElement('style');
  css.textContent = '.langs{margin-left:auto;display:flex;gap:4px;flex:0 0 auto}.langs a.lang{margin-left:0!important;font-weight:600}.langs a.on{background:var(--gold);color:#1a1408!important;border-color:var(--gold)}';
  document.head.appendChild(css);
  const wrap = document.createElement('span');
  wrap.className = 'langs';
  langs.forEach(([code,label,href]) => {
    const a = document.createElement('a');
    a.className = 'lang' + (code === UI.lang ? ' on' : '');
    a.href = href; a.textContent = label; a.lang = code;
    if (code === UI.lang) a.setAttribute('aria-current','page');
    wrap.appendChild(a);
  });
  sw.replaceWith(wrap);
})();
