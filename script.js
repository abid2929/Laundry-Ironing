(function () {
  var WA = '8801775776473';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function openWA(text) {
    window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
  }
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._h);
    t._h = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }

  // Header shadow
  var header = $('#header');
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 10); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  var nav = $('#nav'), btn = $('#menuBtn');
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('open') && !nav.contains(e.target) && !btn.contains(e.target)) {
      nav.classList.remove('open'); btn.classList.remove('open'); document.body.style.overflow = '';
    }
  });
  $$('#nav a').forEach(function (a) {
    a.addEventListener('click', function () {
      nav.classList.remove('open'); btn.classList.remove('open'); document.body.style.overflow = '';
    });
  });

  // Generic WhatsApp buttons
  $$('.js-wa').forEach(function (a) {
    a.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent('আসসালামু আলাইকুম! আমি লন্ড্রি সার্ভিস সম্পর্কে জানতে চাই।');
    a.target = '_blank'; a.rel = 'noopener';
  });

  // Service cards -> ask price on WhatsApp
  $$('.svc-link').forEach(function (b) {
    b.addEventListener('click', function () {
      var s = b.getAttribute('data-svc');
      openWA('আসসালামু আলাইকুম! "' + s + '" সার্ভিসের দাম ও বিস্তারিত জানতে চাই।');
    });
  });

  // Order form
  var form = $('#orderForm');
  function setBad(id, bad) { $(id).closest('.field').classList.toggle('bad', bad); }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('#oName').value.trim();
    var phone = $('#oPhone').value.trim();
    var addr = $('#oAddress').value.trim();
    var svc = $('input[name="svc"]:checked', form);
    var slot = $('input[name="slot"]:checked', form);
    var note = $('#oNote').value.trim();
    var digits = phone.replace(/[^0-9০-৯]/g, '');
    var okPhone = digits.length >= 11;
    setBad('#oPhone', !okPhone);
    setBad('#oAddress', !addr);
    $('#eSvc').closest('.field').classList.toggle('bad', !svc);
    if (!okPhone || !addr || !svc) {
      toast('অনুগ্রহ করে লাল চিহ্নিত ঘরগুলো পূরণ করুন');
      var first = $('.field.bad', form);
      if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    var msg = 'আসসালামু আলাইকুম!\nআমি লন্ড্রি সার্ভিস নিতে চাই।\n\n' +
      (name ? '👤 নাম: ' + name + '\n' : '') +
      '📞 মোবাইল: ' + phone + '\n' +
      '📍 ঠিকানা: ' + addr + '\n' +
      '🧺 সার্ভিস: ' + svc.value + '\n' +
      '🕒 পিকআপের সময়: ' + (slot ? slot.value : '') + '\n' +
      (note ? '📝 তথ্য: ' + note + '\n' : '') +
      '\nঅনুগ্রহ করে পিকআপের সময় জানাবেন। ধন্যবাদ!';
    openWA(msg);
    toast('WhatsApp খোলা হচ্ছে… মেসেজটি পাঠিয়ে দিন');
  });
  $$('input,textarea', form).forEach(function (el) {
    el.addEventListener('input', function () { var f = el.closest('.field'); if (f) f.classList.remove('bad'); });
    el.addEventListener('change', function () { var f = el.closest('.field'); if (f) f.classList.remove('bad'); });
  });

  // Reveal on scroll
  var els = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }
})();
