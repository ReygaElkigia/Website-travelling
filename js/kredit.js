/* Halaman kredit foto: pemotret dan lisensi setiap foto destinasi. */
(function () {
  'use strict';
  var T = window.TRAVEL, App = window.App;
  document.addEventListener('DOMContentLoaded', function () {
    var list = T.DESTINATIONS.filter(function (d) { return d.photo; })
      .sort(function (a, b) { return a.name.localeCompare(b.name, 'id'); });
    document.getElementById('kredit-count').textContent = list.length + ' foto dari ' + T.DESTINATIONS.length + ' destinasi';
    document.getElementById('kredit-list').innerHTML = list.map(function (d) {
      return '<li><a class="kredit-name" href="destinasi.html?id=' + d.id + '">' + App.esc(d.name) + '</a>' +
        '<span class="kredit-by">' + App.photoCredit(d) + '</span></li>';
    }).join('');
  });
})();
