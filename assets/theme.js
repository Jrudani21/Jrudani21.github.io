// Sub-pages follow the home page's theme choice: dark unless the visitor picked "swiss".
(function () {
  function apply() {
    var light = false;
    try { light = localStorage.getItem('theme') === 'swiss'; } catch (e) {}
    document.documentElement.classList.toggle('space', !light);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = light ? '#ffffff' : '#050508';
  }
  apply();
  addEventListener('pageshow', apply);
})();
