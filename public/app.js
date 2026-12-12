(() => {
  'use strict';

  const year = document.querySelector('#current-year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ------------------------------------------------------------------
     Mobil gezinme
  ------------------------------------------------------------------ */
  const navToggle = document.querySelector('#nav-toggle');
  const nav = document.querySelector('#primary-nav');
  if (navToggle && nav) {
    const setNav = (open) => {
      nav.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç/kapat');
    };
    navToggle.addEventListener('click', () => setNav(!nav.classList.contains('open')));
    nav.addEventListener('click', (e) => {
      if (e.target.closest('a')) setNav(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setNav(false);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 900) setNav(false);
    });
  }

  /* ------------------------------------------------------------------
     Sesli okuma
  ------------------------------------------------------------------ */
  const listenButton = document.querySelector('#listen-overview');
  const listenLabel = document.querySelector('#listen-label');
  const speechStatus = document.querySelector('#speech-status');
  const overviewText = [
    'Atlas Pineal. Türkiye de açık kaynak istihbaratı ve KVKK ya dayalı dijital itibar temizliği yapan bir platform.',
    'İnternette senin adın geçen ne var, kim ne bırakmış, öğren ve sil.',
    'Dört hizmetimiz var: hedef ve hesap istihbaratı, risk ve bot radarı, dijital kül ile iz silme ve sedef ile itibar inşası.',
    'Sadece herkese açık kaynakları inceleriz. Şifre kırmayız, kapalı hesaplara sızmayız, on sekiz yaş altını araştırmayız.'
  ].join(' ');

  const resetListen = () => {
    if (!listenButton || !listenLabel) return;
    listenButton.setAttribute('aria-pressed', 'false');
    listenLabel.textContent = 'Bu sayfayı dinle';
  };

  if (listenButton && listenLabel && speechStatus) {
    listenButton.addEventListener('click', () => {
      if (!('speechSynthesis' in window)) {
        speechStatus.textContent = 'Bu tarayıcı sesli okumayı desteklemiyor. Metin sayfada zaten var.';
        return;
      }
      const synthesis = window.speechSynthesis;
      if (synthesis.speaking || synthesis.pending) {
        synthesis.cancel();
        resetListen();
        speechStatus.textContent = 'Sesli okuma durduruldu.';
        return;
      }
      const utterance = new SpeechSynthesisUtterance(overviewText);
      utterance.lang = 'tr-TR';
      utterance.rate = 0.95;
      utterance.onstart = () => {
        listenButton.setAttribute('aria-pressed', 'true');
        listenLabel.textContent = 'Okumayı durdur';
        speechStatus.textContent = 'Okunuyor…';
      };
      utterance.onend = () => {
        resetListen();
        speechStatus.textContent = 'Okuma tamamlandı.';
      };
      utterance.onerror = () => {
        resetListen();
        speechStatus.textContent = 'Ses sentezi başlatılamadı. Metin sayfada okunabilir.';
      };
      synthesis.speak(utterance);
    });
  }

  /* ------------------------------------------------------------------
     Demo terminal — gerçek tarama YAPILMAZ, veri TOPLANMAZ
  ------------------------------------------------------------------ */
  const termOutput = document.getElementById('term-output');

  const DEMO_SCRIPTS = {
    target: [
      ['[DEMO] KONSOL 01 — Hedef ve hesap istihbaratı senaryosu başladı.', 'term-brass'],
      ['[DEMO] AÇIK KAYNAK: arama motoru sonuçları, kamu kayıtları ve herkese açık profiller taranır.', 'term-cyan'],
      ['[DEMO] KAYIT: her bulgu kaynak URL + erişim tarihiyle dosyaya yazılır.', 'term-cyan'],
      ['[DEMO] DOĞRULAMA: bağımsız ikinci kaynakla teyit edilmeyen iddia rapora girmez.', 'term-amber'],
      ['[DEMO] KAPSAM: kapalı hesap, şifre ve gizli iletişim kapsam dışıdır.', 'term-brass'],
      ['[DEMO] TESLİM: bulgu / kanıt / "ne anlıyor" ayrı bölümlerde verilir. Gerçek tarama yapılmadı.', 'term-green']
    ],
    radar: [
      ['[DEMO] KONSOL 02 — Risk ve bot radarı senaryosu başladı.', 'term-brass'],
      ['[DEMO] AYRIŞIM: sahte takipçi, bot ağı ve yapay etkileşim çiftlikleri işaretlenir.', 'term-cyan'],
      ['[DEMO] RİTM: paylaşım zamanlarındaki tutarsızlıklar geçmiş tutarlılık skoruyla birlikte raporlanır.', 'term-cyan'],
      ['[DEMO] UYARI: skor bir tahmindir; bilirkişi tespiti değildir ve karar yerine geçmez.', 'term-amber'],
      ['[DEMO] TESLİM: kaynaklı özet + kanıt klasörü. Gerçek tarama yapılmadı.', 'term-green']
    ],
    purge: [
      ['[DEMO] KONSOL 03 — KÜL (dijital iz silme) senaryosu başladı.', 'term-brass'],
      ['[DEMO] ENVANTER: arama motoru dizinleri, eski forumlar, haber siteleri ve açık sızıntı listeleri haritalanır.', 'term-cyan'],
      ['[DEMO] HUKUK ZEMİNİ: KVKK m.11 unutulma hakkı ve GDPR art.17 kapsamında dilekçe taslağı hazırlanır.', 'term-green'],
      ['[DEMO] TEKNİK: içerik sağlayıcı bildirimi ve arama motoru dizinden çıkarma talebi başlatılır.', 'term-amber'],
      ['[DEMO] KURAL: kaynağından teyit alınmadan "silindi" denmez; kalan kayıtlar raporda ayrıca listelenir.', 'term-brass'],
      ['[DEMO] TESLİM: takip dosyası + durum raporu. Gerçek tarama yapılmadı.', 'term-green']
    ],
    rebuild: [
      ['[DEMO] KONSOL 04 — SEDEF (itibar inşası) senaryosu başladı.', 'term-brass'],
      ['[DEMO] ENVANTER: kendi kontrolünüzdeki resmî kanallar ve sizin hakkınızda doğru bilgi bulunan yerler listelenir.', 'term-cyan'],
      ['[DEMO] İÇERİK: saygın, doğru ve hedefinize uygun itibar içeriği hazırlanır.', 'term-green'],
      ['[DEMO] TAKİP: arama motoru görünürlüğü ve yeni kayıtlar izlenir.', 'term-amber'],
      ['[DEMO] KURAL: sahte hesap, sahte yorum, gizli örgütme ve sahte kimlik kullanılmaz.', 'term-brass'],
      ['[DEMO] TESLİM: içerik planı + takip raporu. Gerçek tarama yapılmadı.', 'term-green']
    ]
  };

  function runDemo(type) {
    const script = DEMO_SCRIPTS[type];
    if (!script || !termOutput) return;
    const screen = document.getElementById('terminal-screen');
    if (screen) screen.scrollIntoView({ behavior: 'smooth', block: 'center' });

    termOutput.textContent = '';
    const stamp = document.createElement('p');
    stamp.className = 'term-line term-dim';
    stamp.textContent = '[DEMO BAŞLANGIÇ · ' + new Date().toLocaleString('tr-TR') + ']';
    termOutput.appendChild(stamp);

    script.forEach((entry, index) => {
      window.setTimeout(() => {
        const line = document.createElement('p');
        line.className = 'term-line ' + entry[1];
        line.textContent = entry[0];
        termOutput.appendChild(line);
      }, index * 450);
    });
  }

  document.querySelectorAll('[data-demo]').forEach((btn) => {
    btn.addEventListener('click', () => runDemo(btn.getAttribute('data-demo')));
  });

  /* ------------------------------------------------------------------
     İletişim formu — e-posta uygulamasını hazırlar
  ------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const contactStatus = document.getElementById('contact-status');
  if (contactForm && contactStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const target = (contactForm.getAttribute('data-contact-email') || '').trim();
      const name = (document.getElementById('c-name') || {}).value || '';
      const email = (document.getElementById('c-email') || {}).value || '';
      const topic = (document.getElementById('c-topic') || {}).value || '';
      const message = (document.getElementById('c-msg') || {}).value || '';

      if (!target || target.indexOf('ADRES') !== -1) {
        contactStatus.textContent = 'İletişim adresi henüz tanımlı değil. Lütfen doğrudan e-posta adresimizi kullanın.';
        return;
      }

      const subject = 'Atlas Pineal talebi — ' + topic;
      const body = [
        'Ad Soyad: ' + name,
        'E-posta: ' + email,
        'Konu: ' + topic,
        '',
        'Mesaj:',
        message
      ].join('\n');

      contactStatus.textContent = 'E-posta uygulamanız açılıyor. Gönder düğmesine basmayı unutmayın.';
      window.location.href = 'mailto:' + target + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }
})();