// Menú móvil y, solo si hay identificador de Analytics, aviso de consentimiento.
(function () {
  var boton = document.querySelector('.menu-boton');
  var nav = document.getElementById('nav-principal');
  if (boton && nav) {
    boton.addEventListener('click', function () {
      var abierto = nav.classList.toggle('abierto');
      boton.setAttribute('aria-expanded', String(abierto));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('abierto')) {
        nav.classList.remove('abierto');
        boton.setAttribute('aria-expanded', 'false');
        boton.focus();
      }
    });
  }

  // Carrusel de mensajes de la portada: avanza solo, se puede pasar a mano y se puede pausar.
  var hero = document.querySelector('.hero');
  if (hero) {
    var slides = [].slice.call(hero.querySelectorAll('.slide'));
    var puntos = [].slice.call(hero.querySelectorAll('.puntos button'));
    var pausa = hero.querySelector('[data-pausa]');
    var lista = hero.querySelector('.slides');
    var actual = 0, timer = null, pausado = false, encima = false;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var ir = function (n) {
      actual = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) {
        var on = i === actual;
        s.classList.toggle('activa', on);
        s.setAttribute('aria-hidden', on ? 'false' : 'true');
        [].forEach.call(s.querySelectorAll('a'), function (a) { a.tabIndex = on ? 0 : -1; });
      });
      puntos.forEach(function (b, i) { b.setAttribute('aria-current', i === actual ? 'true' : 'false'); });
    };
    var parar = function () { if (timer) { clearInterval(timer); timer = null; } };
    var arrancar = function () {
      parar();
      if (!pausado && !encima && !reduce) timer = setInterval(function () { ir(actual + 1); }, 8000);
      if (lista) lista.setAttribute('aria-live', timer ? 'off' : 'polite');
    };
    var fijarPausa = function (v) {
      pausado = v;
      if (pausa) { pausa.textContent = v ? 'Reanudar' : 'Pausar'; pausa.setAttribute('aria-pressed', String(v)); }
      arrancar();
    };
    hero.querySelector('[data-ant]').addEventListener('click', function () { ir(actual - 1); arrancar(); });
    hero.querySelector('[data-sig]').addEventListener('click', function () { ir(actual + 1); arrancar(); });
    puntos.forEach(function (b, i) { b.addEventListener('click', function () { ir(i); arrancar(); }); });
    if (pausa) pausa.addEventListener('click', function () { fijarPausa(!pausado); });
    hero.addEventListener('mouseenter', function () { encima = true; arrancar(); });
    hero.addEventListener('mouseleave', function () { encima = false; arrancar(); });
    hero.addEventListener('focusin', function () { encima = true; arrancar(); });
    hero.addEventListener('focusout', function () { encima = false; arrancar(); });
    var x0 = null;
    hero.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 45) { ir(actual + (dx < 0 ? 1 : -1)); arrancar(); }
    }, { passive: true });
    document.addEventListener('visibilitychange', function () { if (document.hidden) parar(); else arrancar(); });
    ir(0);
    if (reduce) fijarPausa(true); else arrancar();
  }

  var tag = document.currentScript;
  var gaId = tag && tag.getAttribute('data-ga');
  if (!gaId) return;

  var KEY = 'sr-cookies';
  function leer() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function guardar(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  var cargado = false;

  function cargarAnalytics() {
    if (cargado) return;
    cargado = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    gtag('js', new Date());
    // Solo medición agregada de visitas: sin señales de Google, sin personalización y sin identificadores propios.
    gtag('config', gaId, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaId);
    document.head.appendChild(s);
  }

  function aviso() {
    var d = document.createElement('div');
    d.className = 'cookies';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Preferencia de cookies');
    d.innerHTML = '<div class="cookies-in"><p>Usamos Google Analytics para contar visitas de forma agregada y mejorar la web. Solo se activa si lo aceptas. No recogemos nombres, correos ni datos de salud. <a href="/privacidad/">Más información</a></p><div class="acciones"><button type="button" class="boton" data-acepto>Aceptar</button><button type="button" class="boton boton-sec" data-rechazo>Rechazar</button></div></div>';
    document.body.appendChild(d);
    d.querySelector('[data-acepto]').addEventListener('click', function () { guardar('si'); d.remove(); cargarAnalytics(); });
    d.querySelector('[data-rechazo]').addEventListener('click', function () { guardar('no'); d.remove(); });
    d.querySelector('[data-acepto]').focus({ preventScroll: true });
  }

  var estado = leer();
  if (estado === 'si') cargarAnalytics(); else if (estado !== 'no') aviso();

  var cambiar = document.querySelector('[data-cookies]');
  if (cambiar) cambiar.addEventListener('click', function () {
    guardar('');
    if (cargado) { location.reload(); return; }
    if (!document.querySelector('.cookies')) aviso();
  });
})();
