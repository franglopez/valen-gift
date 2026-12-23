(function () {
  var raiz = document.documentElement;
  var puerta = document.getElementById('puerta');
  var carta = document.getElementById('carta');
  var invitacion = document.getElementById('invitacion');
  var acertijo = document.getElementById('acertijo');
  var palabra = document.getElementById('palabra');
  var ayuda = document.getElementById('acertijo-ayuda');
  var sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Palabras que abren la puerta (sin mayúsculas ni acentos)
  var PALABRAS = ['mellon', 'amigo', 'amiga'];

  var PISTAS = [
    'Esa no es. Piensa en un mago ante una puerta cerrada.',
    'Tampoco. La respuesta está escrita en el propio acertijo.',
    'Pista: es lo que dijo Gandalf ante las puertas de Moria. Vale en élfico o en castellano.'
  ];
  var fallos = 0;

  function limpiar(texto) {
    return texto.toLowerCase().normalize('NFD').replace(/[^a-z]/g, '');
  }

  function irALaCarta(espera) {
    setTimeout(function () {
      carta.scrollIntoView({ behavior: sinMovimiento ? 'auto' : 'smooth', block: 'start' });
    }, espera);
  }

  function abrir() {
    raiz.classList.add('abierta');
    // La música empieza al abrirse la puerta (el toque en el botón lo permite)
    var musica = document.getElementById('musica');
    if (!musica.src) musica.src = musica.getAttribute('data-src');
    acertijo.hidden = true;
    invitacion.hidden = false;
    invitacion.querySelector('h1').textContent = 'Pasa, Valen';
    invitacion.querySelector('p').textContent = 'Estás en tu casa.';
    puerta.setAttribute('aria-label', 'Ir a la carta');
    palabra.blur();
    irALaCarta(sinMovimiento ? 0 : 1300);
  }

  puerta.addEventListener('click', function () {
    if (raiz.classList.contains('abierta')) { irALaCarta(0); return; }
    invitacion.hidden = true;
    acertijo.hidden = false;
    palabra.focus();
  });

  acertijo.addEventListener('submit', function (evento) {
    evento.preventDefault();
    if (PALABRAS.indexOf(limpiar(palabra.value)) !== -1) { abrir(); return; }

    ayuda.textContent = palabra.value.trim()
      ? PISTAS[Math.min(fallos, PISTAS.length - 1)]
      : 'Escribe la palabra y dila en voz alta.';
    if (palabra.value.trim()) fallos++;
    ayuda.setAttribute('role', 'alert');
    acertijo.classList.remove('acertijo--fallo');
    void acertijo.offsetWidth;
    acertijo.classList.add('acertijo--fallo');
    palabra.select();
  });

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
