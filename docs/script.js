(function () {
  var raiz = document.documentElement;
  var puerta = document.getElementById('puerta');
  var carta = document.getElementById('carta');
  var sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function abrir(inmediato) {
    var yaAbierta = raiz.classList.contains('abierta');
    raiz.classList.add('abierta');
    puerta.setAttribute('aria-expanded', 'true');
    puerta.setAttribute('aria-label', 'Ir a la carta');
    var espera = yaAbierta || inmediato || sinMovimiento ? 0 : 1300;
    setTimeout(function () {
      carta.scrollIntoView({ behavior: sinMovimiento || inmediato ? 'auto' : 'smooth', block: 'start' });
    }, espera);
  }

  puerta.addEventListener('click', function () { abrir(false); });

  // index.html#abierta muestra la página ya abierta (útil para revisarla)
  if (location.hash === '#abierta') abrir(true);

  // Cuenta atrás hasta el concierto: domingo 11 de abril de 2027
  var cuenta = document.getElementById('cuenta');
  var hoy = new Date();
  var dias = Math.round(
    (Date.UTC(2027, 3, 11) - Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate())) / 86400000
  );
  if (dias > 1) cuenta.textContent = 'Faltan ' + dias + ' días para el concierto.';
  else if (dias === 1) cuenta.textContent = 'El concierto es mañana.';
  else if (dias === 0) cuenta.textContent = 'El concierto es hoy.';
  if (dias >= 0) cuenta.hidden = false;
})();
