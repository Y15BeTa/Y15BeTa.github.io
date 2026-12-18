// Public aggregate response: {totalViews, pageViews, dailyVisitors: [oldest, …, today]}.
// The server groups the last seven calendar days in Hong Kong time (UTC+8).
(function () {
  const endpoint = document.currentScript.dataset.endpoint;
  if (!endpoint || !window.fetch) return;
  const count = n => Number.isSafeInteger(n) && n >= 0;
  const format = n => n.toLocaleString('zh-CN');

  function showBook(book, data) {
    const week = data.dailyVisitors;
    if (!count(data.totalViews) || !Array.isArray(week) || week.length !== 7 || !week.every(count)) return;
    book.querySelector('[data-total]').textContent = format(data.totalViews);
    book.querySelector('[data-today]').textContent = format(week[6]);
    const plot = book.querySelector('.visit-plot');
    const output = book.querySelector('output');
    const buttons = plot.querySelectorAll('button');
    const peak = Math.max(1, ...week);
    const today = new Date(Date.now() + 8 * 3600000).getUTCDay();
    let line = '';
    let previous;
    buttons.forEach((button, i) => {
      const label = i === 6 ? '今天' : '周' + '日一二三四五六'[(today + i + 1) % 7];
      const detail = label + ' · ' + format(week[i]) + ' 位';
      button.setAttribute('aria-label', detail);
      button.querySelector('span').textContent = label;
      const height = 52 * week[i] / peak;
      button.style.setProperty('--level', height + 'px');
      const x = 50 + 100 * i, y = 60 - height;
      line += i ? ` C${x-55} ${previous} ${x-45} ${y} ${x} ${y}` : `M${x} ${y}`;
      previous = y;
      function highlight() {
        output.textContent = detail;
        buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      }
      button.addEventListener('mouseenter', highlight);
      button.addEventListener('focus', highlight);
      button.addEventListener('click', highlight);
      if (i === 6) highlight();
    });
    plot.querySelector('.visit-line').setAttribute('d', line);
    plot.querySelector('.visit-area').setAttribute('d', line + ' V60 H50 Z');
    book.hidden = false;
  }

  const privacy = document.querySelector('#visit-privacy');
  const blocked = navigator.globalPrivacyControl || navigator.doNotTrack === '1';
  const optOut = 'visit-disabled';
  const dailyKey = 'visit-daily';
  if (privacy) {
    try {
      const button = privacy.querySelector('button');
      button.textContent = blocked ? '已遵循浏览器隐私设置' :
        localStorage.getItem(optOut) ? '恢复本机统计' : '本机不参与统计';
      button.disabled = !!blocked;
      button.onclick = () => {
        if (localStorage.getItem(optOut)) localStorage.removeItem(optOut);
        else localStorage.setItem(optOut, '1');
        localStorage.removeItem(dailyKey);
        location.reload();
      };
      privacy.hidden = false;
    } catch (_) { /* If storage is disabled, skip measurement. */ }
  }

  function dailyVisitor() {
    const day = new Date(Date.now() + 8 * 3600000).toISOString().slice(0,10);
    const [saved, id] = (localStorage.getItem(dailyKey) || '').split(':');
    if (saved === day && /^[a-f0-9]{32}$/.test(id)) return id;
    const next = crypto.randomUUID().replace(/-/g, '');
    localStorage.setItem(dailyKey, day + ':' + next);
    return next;
  }

  // Categorise locally so the collector never sees the referring URL or hostname.
  function entrySource() {
    if (!document.referrer) return '直接或未知';
    const host = new URL(document.referrer).hostname;
    if (host === location.hostname) return '站内';
    const domains = {'github.com':'GitHub','cnblogs.com':'博客园','google.com':'Google',
      'google.com.hk':'Google','bing.com':'Bing','baidu.com':'百度'};
    for (const domain in domains) {
      if (host === domain || host.endsWith('.' + domain)) return domains[domain];
    }
    return '其他网站';
  }

  async function pageview(source) {
    const book = document.querySelector('.visit-book');
    const read = document.querySelector('.visit-read');
    try {
      if (blocked || localStorage.getItem(optOut) || !document.querySelector('main .main-col')) return;
      const response = await fetch(endpoint, {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true,
        body: JSON.stringify({path: location.pathname, source, visitor: dailyVisitor()})
      });
      if (!response.ok || response.status === 204 || (!book && !read)) return;
      const data = await response.json();
      // A slow response must never populate the next PJAX page.
      if (book && book.isConnected) showBook(book, data);
      if (read && read.isConnected && count(data.pageViews)) {
        read.querySelector('b').textContent = format(data.pageViews);
        read.hidden = false;
      }
    } catch (_) { /* Keep optional statistics hidden when unavailable. */ }
  }

  document.addEventListener('blog:pageview', () => pageview('站内'));
  pageview(entrySource());
})();
