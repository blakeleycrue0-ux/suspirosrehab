// Menú móvil y, solo si hay identificador de Analytics, aviso de consentimiento.
(function () {
  var cab = document.querySelector('.cabecera');
  var boton = document.querySelector('.menu-boton');
  var nav = document.getElementById('nav-principal');
  var cuerpo = document.body;
  var abrir = function (v) {
    if (!boton || !nav) return;
    nav.classList.toggle('abierto', v);
    cuerpo.classList.toggle('menu-abierto', v);
    if (cab) cab.classList.toggle('cab-menu', v);
    boton.setAttribute('aria-expanded', String(v));
    var t = boton.querySelector('.menu-texto');
    if (t) t.textContent = v ? 'Cerrar' : 'Menú';
  };
  if (boton && nav) {
    boton.addEventListener('click', function () { abrir(!nav.classList.contains('abierto')); });
    [].forEach.call(nav.querySelectorAll('a'), function (a) { a.addEventListener('click', function () { abrir(false); }); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('abierto')) { abrir(false); boton.focus(); }
    });
  }
  // Cabecera: transparente sobre la portada y sólida al bajar
  var marcarScroll = function () { if (cab) cab.classList.toggle('cab-scroll', window.scrollY > 30); };
  marcarScroll();
  window.addEventListener('scroll', marcarScroll, { passive: true });

  // Aparición de bloques al hacer scroll
  var revs = [].slice.call(document.querySelectorAll('.rev'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revs.forEach(function (r) { io.observe(r); });
  } else {
    revs.forEach(function (r) { r.classList.add('visto'); });
  }

  // Carrusel de mensajes de la portada: avanza solo, se puede pasar a mano y se puede pausar.
  var hero = document.querySelector('.hero');
  if (hero) {
    var slides = [].slice.call(hero.querySelectorAll('.slide'));
    var lista = hero.querySelector('.slides');
    var actual = 0, timer = null, encima = false;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var ir = function (n) {
      actual = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) {
        var on = i === actual;
        s.classList.toggle('activa', on);
        s.setAttribute('aria-hidden', on ? 'false' : 'true');
        [].forEach.call(s.querySelectorAll('a'), function (a) { a.tabIndex = on ? 0 : -1; });
      });
    };
    var parar = function () { if (timer) { clearInterval(timer); timer = null; } };
    var arrancar = function () {
      parar();
      if (!encima && !reduce) timer = setInterval(function () { ir(actual + 1); }, 8000);
      if (lista) lista.setAttribute('aria-live', timer ? 'off' : 'polite');
    };
    document.addEventListener('keydown', function (e) {
      var t = e.target && e.target.tagName;
      if (t === 'INPUT' || t === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') { ir(actual + 1); arrancar(); }
      else if (e.key === 'ArrowLeft') { ir(actual - 1); arrancar(); }
    });
    var fa = hero.querySelector('[data-ant]'), fs = hero.querySelector('[data-sig]');
    if (fa) fa.addEventListener('click', function () { ir(actual - 1); arrancar(); });
    if (fs) fs.addEventListener('click', function () { ir(actual + 1); arrancar(); });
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
    arrancar();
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
