(function () {
  var y = document.getElementById('yr'); if (y) y.textContent = new Date().getFullYear();

  // counters
  var els = document.querySelectorAll('[data-n]');
  function run(el) {
    var t = +el.dataset.n, c = 0, step = Math.max(1, Math.ceil(t / 40));
    var id = setInterval(function () { c = Math.min(t, c + step); el.textContent = c; if (c >= t) clearInterval(id); }, 35);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { run(x.target); io.unobserve(x.target); } }); });
    els.forEach(function (el) { io.observe(el); });
  } else els.forEach(function (el) { el.textContent = el.dataset.n; });

  // product filter
  var fs = document.querySelectorAll('.f');
  fs.forEach(function (b) {
    b.addEventListener('click', function () {
      fs.forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on');
      document.querySelectorAll('#plist .card').forEach(function (c) {
        c.style.display = (b.dataset.f === 'all' || c.dataset.cat === b.dataset.f) ? '' : 'none';
      });
    });
  });

  // preselect product from ?product=
  var sel = document.getElementById('fprod');
  if (sel) { var p = new URLSearchParams(location.search).get('product'); if (p) sel.value = p; }

  // close mobile nav on link click
  document.querySelectorAll('.nav a').forEach(function (a) { a.addEventListener('click', function () { document.body.classList.remove('nav-open'); }); });
})();
