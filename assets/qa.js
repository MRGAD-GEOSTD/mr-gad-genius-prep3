/* أداة اختبار داخلية — تشتغل بس لما الرابط يبدأ بـ #qa (مش جزء من اللعبة) */
(function () {
  if (location.hash.indexOf('#qa') !== 0) return;
  var q = {};
  location.hash.slice(1).split('&').forEach(function (kv) { var p = kv.split('='); q[p[0]] = p[1]; });
  var KEY = 'mrGadGeniusPrep3_v1';
  if (!sessionStorage.getItem('qa-seeded')) {
    localStorage.setItem(KEY, JSON.stringify({
      name: 'مالك محمد', avatar: 0, points: 740, sound: false, started: true, badges: [],
      notifs: [{ t: 'أهلاً بيك في أطلس الزمن!', k: 'info', ts: Date.now(), read: false }],
      stages: (function () { var o = {}; for (var i = 0; i < 15; i++) o[i] = { done: true, stars: 3, points: 600 }; return o; })(),
      exam: null
    }));
    sessionStorage.setItem('qa-seeded', '1');
    location.reload();
    return;
  }
  function go() {
    var mode = q.mode || 'intro';
    if (mode === 'map') { document.getElementById('btn-resume').click(); }
    if (mode === 'stage') {
      document.getElementById('btn-resume').click();
      var st = document.querySelector('.st[data-i="' + (q.st || 0) + '"]');
      if (st) st.click();
      var g = document.getElementById('story-go'); if (g) g.click();
    }
    if (mode === 'q') {
      document.getElementById('btn-resume').click();
      window.__qa.jump(+(q.st || 0), +(q.n || 0));
    }
    if (q.log === '1') {
      var orig = CanvasRenderingContext2D.prototype.fillText, out = [];
      CanvasRenderingContext2D.prototype.fillText = function (t) { out.push(String(t)); return orig.apply(this, arguments); };
      window.__qaLog = function () {
        var pre = document.createElement('pre'); pre.id = 'qa-log'; pre.textContent = out.join(' | ');
        document.body.appendChild(pre); document.title = 'LOG ' + out.join(' || ');
      };
    }
    if (mode === 'exam') { document.getElementById('btn-resume').click(); window.__qa.exam(); }
    if (mode === 'wa') {
      window.__qa.cert();
      setTimeout(function () {
        var cap = '';
        var ow = window.open; window.open = function (u) { cap = u; return null; };
        document.getElementById('btn-wa').click();
        window.open = ow;
        var txt = decodeURIComponent((cap.split('text=')[1] || ''));
        var pre = document.createElement('pre'); pre.id = 'qa-log'; pre.textContent = txt; document.body.appendChild(pre);
      }, 700);
    }
    if (mode === 'cert') {
      window.__qa.cert();
      if (q.z === '1') { var cv = document.getElementById('cert-canvas'); cv.style.width = '1600px'; cv.style.maxWidth = 'none'; }
      if (q.log === '1') setTimeout(function () { window.__qaLog(); }, 900);
    }
    if (q.tap === 'sort') {
      setTimeout(function () {
        var c = document.querySelector('#s-pool .m-item'); if (c) c.click();
      }, 500);
    }
    setTimeout(function () {
      var vw = document.documentElement.clientWidth, over = [];
      document.querySelectorAll('body *').forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.width > vw + 1 && r.height > 0 && getComputedStyle(el).overflowX !== 'auto' && getComputedStyle(el).overflowX !== 'scroll') over.push((el.tagName + '.' + el.className).slice(0, 40) + ':' + Math.round(r.width));
      });
      var pre = document.createElement('pre'); pre.id = 'qa-w';
      pre.textContent = 'vw=' + vw + ' docScroll=' + document.documentElement.scrollWidth + ' bodyScroll=' + document.body.scrollWidth + ' over=' + over.slice(0, 6).join(',');
      document.body.appendChild(pre);
    }, 1200);
    document.title = 'QA-READY';
  }
  setTimeout(go, 350);
})();
