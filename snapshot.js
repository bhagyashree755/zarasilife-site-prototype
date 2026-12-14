/* Store Snapshot: a free, client-side check using Google's PageSpeed Insights API.
   Privacy: runs in the visitor's browser. The URL is sent only to Google's PSI API.
   Nothing is stored, logged or sent to ZarasiLife. No cookies, no analytics. */
(function () {
  // TODO(Shree): create a free Google Cloud API key with "PageSpeed Insights API" enabled,
  // restrict it to HTTP referrer https://zarasilife.com/* (and the GitHub Pages URL), then paste it here.
  var PSI_API_KEY = "";
  var ENDPOINT = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed";

  var form = document.getElementById("snap");
  if (!form) return;
  var input = document.getElementById("snap-url");
  var out = document.getElementById("snap-out");
  var btn = document.getElementById("snap-go");

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function norm(u) {
    u = (u || "").trim();
    if (!u) return "";
    if (!/^https?:\/\//i.test(u)) u = "https://" + u;
    try { var x = new URL(u); if (!/\./.test(x.hostname)) return ""; return x.href; } catch (e) { return ""; }
  }
  function fallbackLink(u) {
    return '<a class="btn ghost" href="https://pagespeed.web.dev/analysis?url=' + encodeURIComponent(u) + '" rel="noopener" target="_blank">Run it on pagespeed.web.dev instead</a>';
  }
  function band(score) { return score >= 90 ? "Good" : score >= 50 ? "Needs work" : "Poor"; }
  function fieldRow(name, m, unit, good, poor) {
    if (!m || m.percentile == null) return "";
    var v = m.percentile; var shown = unit === "s" ? (v / 1000).toFixed(1) + " s" : unit === "ms" ? v + " ms" : (v / 100).toFixed(2);
    var cat = m.category === "FAST" ? "Good" : m.category === "AVERAGE" ? "Needs work" : m.category === "SLOW" ? "Poor" : "";
    return "<tr><th scope=\"row\">" + name + "</th><td>" + shown + "</td><td>" + cat + "</td></tr>";
  }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var u = norm(input.value);
    if (!u) { out.innerHTML = '<p class="snap-msg">Please enter a full store address, for example https://yourstore.com</p>'; return; }
    var strat = (form.querySelector('input[name="strategy"]:checked') || {}).value || "mobile";
    var q = ENDPOINT + "?url=" + encodeURIComponent(u) + "&strategy=" + strat + "&category=performance" + (PSI_API_KEY ? "&key=" + encodeURIComponent(PSI_API_KEY) : "");
    btn.disabled = true; btn.textContent = "Checking… (about 20–40 s)";
    out.innerHTML = '<p class="snap-msg" role="status">Asking Google PageSpeed Insights to load ' + esc(u) + ' on a simulated ' + strat + ' device…</p>';
    var ctl = ("AbortController" in window) ? new AbortController() : null;
    var t = setTimeout(function () { if (ctl) ctl.abort(); }, 90000);
    fetch(q, ctl ? { signal: ctl.signal } : {}).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, status: r.status, j: j }; }); })
      .then(function (res) {
        clearTimeout(t);
        if (!res.ok || !res.j.lighthouseResult) {
          var why = res.status === 429 ? "The free daily quota for this check has run out." : "Google couldn't complete the check for this address.";
          out.innerHTML = '<p class="snap-msg">' + why + ' You can run the same free test directly on Google\'s site.</p><div class="btn-row">' + fallbackLink(u) + '</div>';
          return;
        }
        var lr = res.j.lighthouseResult, a = lr.audits || {};
        var score = Math.round((lr.categories.performance.score || 0) * 100);
        var le = (res.j.loadingExperience && res.j.loadingExperience.metrics) || {};
        var field = fieldRow("Largest Contentful Paint", le.LARGEST_CONTENTFUL_PAINT_MS, "s") + fieldRow("Interaction to Next Paint", le.INTERACTION_TO_NEXT_PAINT, "ms") + fieldRow("Cumulative Layout Shift", le.CUMULATIVE_LAYOUT_SHIFT_SCORE, "cls");
        var opps = Object.keys(a).map(function (k) { return a[k]; })
          .filter(function (x) { return x.details && x.details.type === "opportunity" && x.details.overallSavingsMs > 100; })
          .sort(function (x, y) { return y.details.overallSavingsMs - x.details.overallSavingsMs; }).slice(0, 3);
        var lab = ["largest-contentful-paint", "total-blocking-time", "cumulative-layout-shift", "speed-index"].map(function (k) {
          return a[k] ? "<tr><th scope=\"row\">" + esc(a[k].title) + "</th><td>" + esc(a[k].displayValue || "") + "</td><td></td></tr>" : "";
        }).join("");
        out.innerHTML =
          '<div class="snap-res">' +
          '<div class="snap-score"><span class="n">' + score + '</span><span class="l">Performance, ' + strat + '<br>' + band(score) + '</span></div>' +
          '<div><h3>Lab test (simulated)</h3><table class="snap-t"><tbody>' + lab + '</tbody></table>' +
          (field ? '<h3>Real visitors (Chrome UX Report, last 28 days)</h3><table class="snap-t"><tbody>' + field + '</tbody></table>' : '<p class="note">Not enough real-visitor data from Google for this store yet, so only the lab test is shown.</p>') +
          (opps.length ? '<h3>Biggest speed opportunities</h3><ul class="snap-o">' + opps.map(function (o) { return "<li>" + esc(o.title) + " <span class=\"note\">(about " + (o.details.overallSavingsMs / 1000).toFixed(1) + " s)</span></li>"; }).join("") + "</ul>" : "") +
          '</div></div>' +
          '<p class="note">Speed is one signal. It says nothing yet about checkout, stock, integrations or operations; that is what the audit covers.</p>' +
          '<div class="btn-row"><a class="btn" href="https://cal.com/zarasidigital/15min">Talk it through: free 15-minute fit call</a>' + fallbackLink(u) + '</div>';
      })
      .catch(function () {
        clearTimeout(t);
        out.innerHTML = '<p class="snap-msg">The check didn\'t finish (network or time-out). You can run the same free test on Google\'s site.</p><div class="btn-row">' + fallbackLink(u) + '</div>';
      })
      .then(function () { btn.disabled = false; btn.textContent = "Run free snapshot"; });
  });
})();
