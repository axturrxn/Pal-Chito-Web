function marcarPagina() {
  var ruta = location.hash.replace(/^#\/?/, '').split(/[/?]/)[0];
  document.body.dataset.pagina = ruta || 'inicio';
}
addEventListener('hashchange', marcarPagina);
marcarPagina();

/* Tema claro / oscuro */
(function () {
  /* Iconos inspirados en el bordado chiapaneco (rombos / estrella de 8 puntas). Sol = ir a claro, luna = ir a oscuro */
  var ICONO_SOL = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M12 1.5l2 3.7-2 3.7-2-3.7z"/><path d="M12 22.5l2-3.7-2-3.7-2 3.7z"/><path d="M1.5 12l3.7-2 3.7 2-3.7 2z"/><path d="M22.5 12l-3.7 2-3.7-2 3.7-2z"/><path d="M12 3.4l1.4 2.5-1.4 2.5-1.4-2.5z" transform="rotate(45 12 12)"/><path d="M12 3.4l1.4 2.5-1.4 2.5-1.4-2.5z" transform="rotate(135 12 12)"/><path d="M12 3.4l1.4 2.5-1.4 2.5-1.4-2.5z" transform="rotate(225 12 12)"/><path d="M12 3.4l1.4 2.5-1.4 2.5-1.4-2.5z" transform="rotate(315 12 12)"/><circle class="acento" cx="12" cy="12" r="3.1" stroke="none"/></svg>';
  var ICONO_LUNA = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path class="acento" d="M19.5 14.6A8.3 8.3 0 0 1 9.4 4.5a8.3 8.3 0 1 0 10.1 10.1z"/><path d="M17.2 3.3l1.1 1.6-1.1 1.6-1.1-1.6z"/><path d="M20.6 8.2l.8 1.2-.8 1.2-.8-1.2z"/><path d="M14.2 7.4l.7 1-.7 1-.7-1z"/></svg>';

  var raiz = document.documentElement;
  var boton = document.getElementById('tema');

  function aplicar(tema) {
    raiz.dataset.tema = tema;
    if (!boton) return;
    var oscuro = tema === 'dark';
    boton.innerHTML = oscuro ? ICONO_SOL : ICONO_LUNA;
    boton.setAttribute('aria-label', oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  }

  aplicar(raiz.dataset.tema || 'light');

  if (boton) {
    boton.addEventListener('click', function () {
      var nuevo = raiz.dataset.tema === 'dark' ? 'light' : 'dark';
      aplicar(nuevo);
      try { localStorage.setItem('tema', nuevo); } catch (e) {}
    });
  }
})();

/* Encabezado tipo Amazon: se esconde al bajar, reaparece al subir */
(function () {
  var top = document.querySelector('.top');
  if (!top) return;
  var ultimo = window.scrollY, pendiente = false;
  var acum = 0;        /* px acumulados en la dirección actual */
  var ARRIBA = 80;     /* cerca del inicio siempre se muestra */
  var PARA_OCULTAR = 12;    /* basta un poco de scroll hacia abajo */
  var PARA_MOSTRAR = 260;   /* hay que subir bastante para que reaparezca */

  function menuAbierto() {
    var b = document.querySelector('.burger');
    return b && b.getAttribute('aria-expanded') === 'true';
  }
  function actualizar() {
    pendiente = false;
    var y = Math.max(0, window.scrollY);
    var d = y - ultimo;
    ultimo = y;
    if (y <= ARRIBA || menuAbierto() || top.contains(document.activeElement)) {
      top.classList.remove('oculto'); acum = 0; return;
    }
    if (d === 0) return;
    /* si cambia de dirección, se reinicia la cuenta */
    if ((d > 0) !== (acum > 0)) acum = 0;
    acum += d;
    if (acum > PARA_OCULTAR) top.classList.add('oculto');
    else if (acum < -PARA_MOSTRAR) top.classList.remove('oculto');
  }
  addEventListener('scroll', function () {
    if (!pendiente) { pendiente = true; requestAnimationFrame(actualizar); }
  }, { passive: true });
  /* al cambiar de página vuelve a mostrarse */
  addEventListener('hashchange', function () { top.classList.remove('oculto'); ultimo = window.scrollY; acum = 0; });
  /* el foco de teclado dentro del encabezado lo muestra */
  top.addEventListener('focusin', function () { top.classList.remove('oculto'); });
})();
