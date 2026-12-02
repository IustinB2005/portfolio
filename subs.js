// YouTube subscriber milestone bar. Reads subs.json (updated by the GitHub Action, or by hand).
(function () {
  var MILESTONES = [100, 250, 500, 1000, 2500, 5000, 10000, 25000, 50000, 100000];
  var el = document.getElementById('subs');
  if (!el) return;
  fetch('subs.json', {cache: 'no-cache'})
    .then(function (r) { return r.json(); })
    .then(function (d) {
      var n = Math.max(0, d.count | 0);
      var goal = MILESTONES.filter(function (m) { return m > n; })[0] || n;
      var prev = MILESTONES.filter(function (m) { return m <= n; }).pop() || 0;
      var pct = goal > prev ? ((n - prev) / (goal - prev)) * 100 : 100;
      el.querySelector('.subs-count').textContent = n.toLocaleString('en-US');
      el.querySelector('.subs-goal').textContent = goal.toLocaleString('en-US');
      el.querySelector('.subs-left').textContent =
        (goal - n) + ' to go' + (prev ? ' · ' + prev.toLocaleString('en-US') + ' reached ✓' : '');
      el.hidden = false;
      // animate fill + count up
      requestAnimationFrame(function () {
        el.querySelector('.subs-fill').style.width = pct.toFixed(1) + '%';
      });
      var c = el.querySelector('.subs-count'), t0 = null, from = Math.max(prev, Math.round(n * 0.6));
      function step(t) {
        if (!t0) t0 = t;
        var k = Math.min(1, (t - t0) / 1200), e = 1 - Math.pow(1 - k, 3);
        c.textContent = Math.round(from + (n - from) * e).toLocaleString('en-US');
        if (k < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    })
    .catch(function () {});
})();
