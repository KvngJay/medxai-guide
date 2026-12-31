(function () {
  var t = localStorage.getItem('medxai-theme');
  if (t === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
})();
