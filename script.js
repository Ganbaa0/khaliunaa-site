(function () {
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var scene = document.getElementById('scene'), hero = document.getElementById('hero');
    var tx = 0, ty = 0, cx = 0, cy = 0, sy = 0;
    function move(e) { var p = e.touches ? e.touches[0] : e; tx = p.clientX / innerWidth - .5; ty = p.clientY / innerHeight - .5 }
    if (!reduce) {
        addEventListener('pointermove', move);
        addEventListener('touchmove', move, { passive: true });
        addEventListener('scroll', function () { sy = Math.min(scrollY, innerHeight) }, { passive: true });
        (function loop() {
            cx += (tx - cx) * .06; cy += (ty - cy) * .06;
            scene.style.transform = 'translateZ(' + (-sy * .5) + 'px) translateY(' + (sy * .2) + 'px) rotateX(' + (-10 - cy * 16 + sy * .02) + 'deg) rotateY(' + (cx * 26) + 'deg)';
            requestAnimationFrame(loop);
        })();
        document.querySelectorAll('.card').forEach(function (c) {
            c.addEventListener('pointermove', function (e) {
                var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
                c.style.setProperty('--ry', ((x - .5) * 16) + 'deg'); c.style.setProperty('--rx', ((.5 - y) * 16) + 'deg');
                c.style.setProperty('--mx', (x * 100) + '%'); c.style.setProperty('--my', (y * 100) + '%');
            });
            c.addEventListener('pointerleave', function () { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg') });
        });
    } else { scene.style.transform = 'rotateX(-10deg)' }
    var nav = document.getElementById('nav'), mb = document.getElementById('mb');
    mb.addEventListener('click', function () { var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o) });
    nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false') } });
    var io = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
            if (!en.isIntersecting) return; var el = en.target, to = +el.dataset.to, t0 = null; io.unobserve(el);
            if (reduce) return;
            (function step(t) { t0 = t0 || t; var p = Math.min((t - t0) / 1400, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + '+'; if (p < 1) requestAnimationFrame(step) })(performance.now());
        })
    });
    document.querySelectorAll('[data-to]').forEach(function (el) { io.observe(el) });
    // Холбоо барих мэдээлэл (config.js)
    var em = document.getElementById('em'), fb = document.getElementById('fb'), ig = document.getElementById('ig');
    em.href = 'mailto:' + SITE.email; em.querySelector('span').textContent = SITE.email;
    ig.href = 'https://www.instagram.com/' + SITE.instagram; ig.querySelector('span').textContent = '@' + SITE.instagram;
    if (SITE.facebook) fb.href = SITE.facebook; else fb.parentNode.hidden = true;

    // Гараар зураг нээх, цэс хаах
    document.querySelectorAll('.card img').forEach(function (i) { i.tabIndex = 0; i.setAttribute('role', 'button') });
    document.addEventListener('keydown', function (e) {
        if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.card img')) { e.preventDefault(); e.target.click() }
        if (e.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); mb.focus() }
    });
    // Жинхэнэ имэйл оруулах хүртэл маягтын оронд залгах товч харуулна
  if(!SITE.formKey&&SITE.email.indexOf('@example.com')>0){
    em.parentNode.hidden=true;
    var f0=document.getElementById('cf');
    f0.hidden=true;
    f0.insertAdjacentHTML('afterend','<a class="btn" href="tel:+976'+SITE.phone+'">Залгаж захиалах</a>');
    f0.previousElementSibling.textContent='Зураг авалтын огноо, төрлөө утсаар хэлнэ үү.';
  }

  // Байхгүй зургийг нууж, логогийн оронд нэрийг нь бичнэ
  document.querySelectorAll('.card img,.fr img,.track.logos img').forEach(function(i){
    function fail(){if(i.closest('.logos'))i.replaceWith(i.alt);else i.remove()}
    i.addEventListener('error',fail);
    if(i.complete&&!i.naturalWidth)fail();
  });

  // Зураг томруулах
    var lb = document.getElementById('lb');
    document.addEventListener('click', function (e) {
        if (e.target.matches('.card img')) { lb.querySelector('img').src = e.target.src; lb.querySelector('img').alt = e.target.alt; }
    });
    lb.addEventListener('click', function () { lb.close() });

    // Захиалгын маягт
    document.getElementById('cf').addEventListener('submit', function (e) {
        e.preventDefault();
        var f = e.target, ok = document.getElementById('ok'), btn = f.querySelector('button');
        if (!SITE.formKey) {
            location.href = 'mailto:' + SITE.email + '?subject=' + encodeURIComponent('Зураг авалтын захиалга') + '&body=' + encodeURIComponent(f.msg.value + '\n\nИмэйл: ' + f.mail.value);
            ok.textContent = 'Имэйл програм нээгдэхгүй бол ' + SITE.email + ' хаяг руу бичнэ үү.';
            return;
        }
        btn.disabled = true; ok.textContent = 'Илгээж байна…';
        fetch('https://api.web3forms.com/submit', {
            method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ access_key: SITE.formKey, subject: 'Зураг авалтын захиалга', email: f.mail.value, message: f.msg.value })
        })
            .then(function (r) { return r.json() })
            .then(function (d) { if (!d.success) throw 0; f.reset(); ok.textContent = 'Илгээлээ. Баярлалаа.' })
            .catch(function () { ok.textContent = 'Илгээж чадсангүй. ' + SITE.email + ' хаяг руу бичнэ үү.' })
            .then(function () { btn.disabled = false });
    });
})();