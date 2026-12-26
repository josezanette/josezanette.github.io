/**
 * Classic script, loaded before the game. If the game fails to load or to start, or the page
 * stalls, the player gets an explanation and a way to retry instead of an endless wait.
 */
(function () {
  // The title font is needed first. Browsers refuse this hint when the page is opened from disk, where it would gain nothing.
  if (/^http/.test(location.protocol)) { var hint = document.createElement('link'); hint.rel = 'preload'; hint.as = 'font'; hint.type = 'font/woff2'; hint.crossOrigin = ''; hint.href = './assets/fonts/jersey-10-latin-400-normal.woff2'; document.head.appendChild(hint); }
  function explain(text) {
    var box = document.getElementById('sr-loading');
    if (!box || box.dataset.failed) return;
    box.dataset.failed = 'true';
    box.innerHTML = '<span>' + (typeof text === 'string' ? text : 'Não deu para carregar o jogo. ' + (location.protocol === 'file:' ? 'Extraia o arquivo .zip inteiro e abra o index.html de dentro da pasta extraída.' : 'Verifique a conexão e tente de novo.')) + '<br><a href="">Recarregar</a></span>';
  }
  if (!('noModule' in document.createElement('script'))) window.addEventListener('DOMContentLoaded', function () { explain('Este navegador é antigo demais para o STAR RAID. Atualize-o ou use outro.'); });
  window.addEventListener('error', function (e) {
    if (e.target && e.target.tagName === 'SCRIPT') explain(); // file missing
    else if (e.message) explain('O jogo não conseguiu iniciar neste navegador. Atualize o navegador ou use outro.');
  }, true);
  setTimeout(explain, 15000); // the box no longer exists once the game has started
})();
