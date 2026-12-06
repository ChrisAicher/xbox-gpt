(() => {
  const d = document, key = 'xbox-history';
  if (location.origin !== 'https://chatgpt.com') return alert('Open chatgpt.com first');
  const old = d.getElementById(key);
  if (old) { old.remove(); return; }
  const make = (tag, text, css) => {
    const e = d.createElement(tag);
    if (text) e.textContent = text;
    if (css) e.style.cssText = css;
    return e;
  };
  const p = make('div', '', 'position:fixed;left:0;top:0;bottom:0;width:min(360px,90vw);box-sizing:border-box;background:#212121;color:#eee;z-index:2147483647;display:flex;flex-direction:column;padding:14px;gap:10px;box-shadow:0 0 25px #0008;font:15px system-ui');
  p.id = key;
  const h = make('div', 'Loading history...', 'font-size:20px;font-weight:bold');
  const style = 'padding:10px;background:#333;color:white;border:1px solid #555;border-radius:8px';
  const q = make('input', '', style);
  q.placeholder = 'Search conversations...';
  const filter = make('select', '', style);
  for (const [v,t] of [['all','All conversations'],['regular','Regular chats'],['work','Work / task chats']]) {
    const o = make('option', t); o.value = v; filter.append(o);
  }
  const list = make('div', '', 'flex:1;overflow:auto;min-height:0');
  let items = [];
  function render() {
    list.replaceChildren();
    const a = items.filter(x => x.title.toLowerCase().includes(q.value.toLowerCase()) && (filter.value === 'all' || filter.value === x.group));
    h.textContent = 'Chat history (' + a.length + '/' + items.length + ')';
    for (const x of a) {
      const l = make('a', x.title, 'display:block;color:#eee;text-decoration:none;padding:11px 6px;border-bottom:1px solid #383838');
      l.href = '/c/' + x.id;
      if (location.pathname === '/c/' + x.id) l.style.background = '#444';
      list.append(l);
    }
  }
  q.oninput = filter.onchange = render;
  function load() {
    h.textContent = 'Loading history...';
    const f = make('iframe', '', 'display:none');
    f.onload = () => {
      try {
        const raw = f.contentDocument.body.innerText;
        const rx = /"([a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12})"\s*,\s*("(?:[^"\\]|\\.)*")\s*,\s*"(\d{4}-\d{2}-\d{2}T[^"]+)"\s*,\s*"(\d{4}-\d{2}-\d{2}T[^"]+)"/gi;
        const m = new Map();
        const lines = raw.split('\n').filter(x => /^P\d+:/.test(x));
        const chunks = lines.length ? lines : [raw];
        chunks.forEach((s,i) => {
          const first = /"id"\s*,\s*("[a-f0-9-]{36}")\s*,\s*"title"\s*,\s*("(?:[^"\\]|\\.)*")\s*,\s*"create_time"\s*,\s*("[^"\n]+")\s*,\s*"update_time"\s*,\s*("[^"\n]+")/i.exec(s);
          if (first) s = s.replace(first[0], first.slice(1).join(','));
          for (const x of s.matchAll(rx)) m.set(x[1], {id:x[1], title:JSON.parse(x[2]), updated:x[4], group:lines.length ? (i===0?'regular':'work') : 'unknown'});
        });
        items = [...m.values()].sort((a,b) => b.updated.localeCompare(a.updated));
        if (!items.length) throw Error('No chats recognised; length ' + raw.length);
        render();
      } catch(e) { h.textContent = e.message; }
      finally { f.remove(); refresh.disabled = false; }
    };
    f.onerror = () => { h.textContent = 'Loading failed'; f.remove(); refresh.disabled = false; };
    refresh.disabled = true;
    f.src = '/_root.data';
    p.append(f);
  }
  const controls = make('div', '', 'display:flex;gap:8px');
  const btn = (t,fn) => {const b=make('button',t,'flex:1;padding:10px;background:#333;color:white;border:0;border-radius:8px'); b.onclick=fn; return b;};
  const refresh = btn('Refresh',load), close=btn('Close',()=>p.remove());
  controls.append(refresh,close);
  p.append(h,q,filter,list,controls);
  d.body.append(p);
  load();
})()