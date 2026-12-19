document.addEventListener('DOMContentLoaded', () => {
  // 0. DỰNG FORM RSVP TỰ ĐỘNG
  const rsvpMount = document.getElementById('rsvpMount');
  if (rsvpMount && !document.getElementById('rsvpForm')) {
    rsvpMount.innerHTML =
      '<form class="rsvp-form" id="rsvpForm">' +
      '<input type="text" name="name" id="rsvpName" placeholder="Tên của bạn" required />' +
      '<select name="side" required><option value="Nhà Trai">Khách mời Nhà Trai (Anh Dũng)</option><option value="Nhà Gái">Khách mời Nhà Gái (Phương Thảo)</option></select>' +
      '<select name="attend" required><option value="Tham dự">Mình chắc chắn sẽ tham dự</option><option value="Bận">Rất tiếc mình bận không thể đến</option></select>' +
      '<select name="guests"><option value="1 người">Đi 1 mình</option><option value="2 người">Đi cùng người thương (2 người)</option><option value="Gia đình">Đi cùng gia đình</option></select>' +
      '<textarea name="wish" rows="3" placeholder="Gửi lời chúc tới Anh Dũng & Phương Thảo..."></textarea>' +
      '<button type="submit" class="submit-btn" id="submitBtn">Gửi Xác Nhận</button>' +
      '<p class="form-status" id="formStatus"></p>' +
      '</form>';
  }

  const phoneViewport = document.getElementById('phoneViewport');
  const toggleMobileView = document.getElementById('toggleMobileView');
  const replayIntroBtn = document.getElementById('replayIntroBtn');

  // Mặc định hiển thị đúng giao diện thật của thiết bị (PC ra PC, Điện thoại ra Điện thoại)
  if (toggleMobileView) {
    toggleMobileView.textContent = '📱 Xem thử khung Điện thoại';
    toggleMobileView.addEventListener('click', () => {
      const isMobile = document.body.classList.toggle('mobile-frame-mode');
      toggleMobileView.textContent = isMobile ? '🖥️ Quay lại giao diện Máy tính' : '📱 Xem thử khung Điện thoại';
      updateTimelineOnScroll();
    });
  }


  // 1. CÁ NHÂN HÓA TÊN KHÁCH QUA URL (?to=Anh+Minh)
  const params = new URLSearchParams(window.location.search);
  const guestName = params.get('to');
  if (guestName && guestName.trim() !== '') {
    const cleanName = guestName.trim();
    const coverEl = document.getElementById('coverGuestName');
    const bodyEl = document.getElementById('bodyGuestName');
    const rsvpInput = document.getElementById('rsvpName');
    if (coverEl) coverEl.textContent = cleanName;
    if (bodyEl) bodyEl.textContent = cleanName;
    if (rsvpInput) rsvpInput.value = cleanName;
  }

  // 2. MỞ 4 CÁNH PHONG BÌ THEO ĐÚNG THỨ TỰ: TRÊN (1+5) -> DƯỚI (2) -> HAI BÊN (3 & 4) -> NỀN 6 -> ẢNH 1 + KHUNG 7
  const envelopeOverlay = document.getElementById('envelopeOverlay');
  const envelopeWrapper = document.getElementById('envelopeWrapper');
  const flapTop = document.getElementById('flapTop');
  const flapBottom = document.getElementById('flapBottom');
  const flapLeft = document.getElementById('flapLeft');
  const flapRight = document.getElementById('flapRight');
  const envCta = document.getElementById('envCta');
  const insidePhoto = document.querySelector('.env-inside-photo');
  const sceneHero = document.getElementById('sceneHero');
  const bgMusic = document.getElementById('bgMusic');
  const musicToggle = document.getElementById('musicToggle');

  let isOpened = false;

  function startMusic() {
    if (!bgMusic) return;
    bgMusic.play().then(() => {
      if (musicToggle) musicToggle.classList.add('playing');
    }).catch(() => {});
  }

  function openFourFlaps() {
    if (isOpened) return;
    isOpened = true;
    startMusic();

    if (envCta) envCta.classList.add('is-hidden');

    // Bước 1: Nắp trên cùng con dấu sáp (1.png + 5.png) mở ra trước
    if (flapTop) flapTop.classList.add('is-open');

    // Bước 2: Nắp dưới (2.png) mở ra
    setTimeout(() => {
      if (flapBottom) flapBottom.classList.add('is-open');
    }, 450);

    // Bước 3: Hai cánh bên (3.png và 4.png) mở ra, lộ nền giấy 6.png
    setTimeout(() => {
      if (flapLeft) flapLeft.classList.add('is-open');
      if (flapRight) flapRight.classList.add('is-open');
    }, 900);

    // Bước 4: Hình cưới anh-cuoi-1.JPG hiện lên bên trong
    setTimeout(() => {
      if (insidePhoto) insidePhoto.classList.add('is-revealed');
    }, 1350);

    // Bước 5: Chuyển mượt vào Cảnh Hero, hiện khung 7.png + lần lượt từng dòng chữ & mở khóa cuộn
    setTimeout(() => {
      if (envelopeWrapper) envelopeWrapper.classList.add('is-zooming');
    }, 1850);

    setTimeout(() => {
      if (envelopeOverlay) envelopeOverlay.classList.add('is-dismissed');
      if (phoneViewport) phoneViewport.classList.remove('is-locked');
      if (sceneHero) sceneHero.classList.add('is-active');
    }, 2350);
  }

  if (envelopeOverlay) {
    envelopeOverlay.addEventListener('click', openFourFlaps);
  }

  // Nút xem lại hiệu ứng mở 4 cánh từ đầu
  if (replayIntroBtn) {
    replayIntroBtn.addEventListener('click', () => {
      isOpened = false;
      if (phoneViewport) {
        phoneViewport.scrollTop = 0;
        phoneViewport.classList.add('is-locked');
      }
      window.scrollTo(0, 0);
      if (envelopeOverlay) envelopeOverlay.classList.remove('is-dismissed');
      if (envelopeWrapper) envelopeWrapper.classList.remove('is-zooming');
      if (flapTop) flapTop.classList.remove('is-open');
      if (flapBottom) flapBottom.classList.remove('is-open');
      if (flapLeft) flapLeft.classList.remove('is-open');
      if (flapRight) flapRight.classList.remove('is-open');
      if (envCta) envCta.classList.remove('is-hidden');
      if (insidePhoto) insidePhoto.classList.remove('is-revealed');
      if (sceneHero) sceneHero.classList.remove('is-active');
    });
  }

  if (musicToggle) {
    musicToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!bgMusic) return;
      if (bgMusic.paused) {
        startMusic();
      } else {
        bgMusic.pause();
        musicToggle.classList.remove('playing');
      }
    });
  }

  // 3. HIỆU ỨNG CUỘN CHO CẢNH 2 (PHONG BÌ LỤA), CẢNH 3, CẢNH 4 & CÁC PHẦN SAU
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.scene-pocket, .silk-envelope-stage, .scene-couple, .scene-ceremony, .reveal-section')
    .forEach((el) => observer.observe(el));

  // 4. CẢNH 5: TIMELINE 16.png VẼ DẦN THEO NHỊP CUỘN
  const timelineSection = document.getElementById('timelineSection');
  const timelineCurveMask = document.getElementById('timelineCurveMask');
  const milestones = document.querySelectorAll('.milestone');

  function updateTimelineOnScroll() {
    if (!timelineSection || !timelineCurveMask) return;
    const isFrame = document.body.classList.contains('mobile-frame-mode');
    const containerRect = (isFrame && phoneViewport)
      ? phoneViewport.getBoundingClientRect()
      : { top: 0, height: window.innerHeight };
    const rect = timelineSection.getBoundingClientRect();
    const relativeTop = rect.top - containerRect.top;
    const viewH = containerRect.height;

    const progress = Math.min(1, Math.max(0, (viewH * 0.78 - relativeTop) / (rect.height * 0.85)));
    const bottomInset = (1 - progress) * 100;
    timelineCurveMask.style.clipPath = `inset(0 0 ${bottomInset}% 0)`;

    milestones.forEach((item) => {
      const triggerAt = parseFloat(item.dataset.step || '0');
      if (progress >= triggerAt) {
        item.classList.add('is-shown');
      }
    });
  }

  window.addEventListener('scroll', updateTimelineOnScroll, { passive: true });
  if (phoneViewport) phoneViewport.addEventListener('scroll', updateTimelineOnScroll, { passive: true });
  updateTimelineOnScroll();

  // 5. ĐẾM NGƯỢC ĐẾN 08:00 NGÀY 26/12/2026
  const targetTime = new Date('2026-12-26T08:00:00+07:00').getTime();
  function updateCountdown() {
    const diff = Math.max(0, targetTime - Date.now());
    const dEl = document.getElementById('cdDays');
    if (!dEl) return;
    dEl.textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
    document.getElementById('cdHours').textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, '0');
    document.getElementById('cdMinutes').textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, '0');
    document.getElementById('cdSeconds').textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // 6. ALBUM 24 ẢNH CƯỚI LƯỚT NGANG + XEM TOÀN MÀN HÌNH
  const upperExtNumbers = new Set([1, 9, 10, 11, 12, 13]);
  const photoFiles = Array.from({ length: 24 }, (_, idx) => {
    const num = idx + 1;
    const ext = upperExtNumbers.has(num) ? 'JPG' : 'jpg';
    return `anh-cuoi-${num}.${ext}`;
  });

  const albumTrack = document.getElementById('albumTrack');
  const albumPrevBtn = document.getElementById('albumPrevBtn');
  const albumNextBtn = document.getElementById('albumNextBtn');
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  let currentPhotoIndex = 0;

  if (albumTrack) {
    photoFiles.forEach((src, index) => {
      const slide = document.createElement('div');
      slide.className = 'album-slide';
      const img = document.createElement('img');
      img.src = src;
      img.alt = `Ảnh cưới ${index + 1}`;
      img.loading = 'lazy';
      slide.appendChild(img);
      slide.addEventListener('click', () => {
        currentPhotoIndex = index;
        if (lbImg) lbImg.src = photoFiles[currentPhotoIndex];
        if (lightbox) lightbox.classList.add('is-open');
      });
      albumTrack.appendChild(slide);
    });

    if (albumPrevBtn) {
      albumPrevBtn.addEventListener('click', () => {
        albumTrack.scrollBy({ left: -260, behavior: 'smooth' });
      });
    }
if (albumNextBtn) {
albumNextBtn.addEventListener('click', () => {
albumTrack.scrollBy({ left: 260, behavior: 'smooth' });
});
}
}
const lbClose = document.getElementById('lbClose');
const lbPrev = document.getElementById('lbPrev');
const lbNext = document.getElementById('lbNext');
if (lbClose) lbClose.addEventListener('click', () => lightbox.classList.remove('is-open'));
if (lbPrev) lbPrev.addEventListener('click', () => {
currentPhotoIndex = (currentPhotoIndex - 1 + photoFiles.length) % photoFiles.length;
lbImg.src = photoFiles[currentPhotoIndex];
});
if (lbNext) lbNext.addEventListener('click', () => {
currentPhotoIndex = (currentPhotoIndex + 1) % photoFiles.length;
lbImg.src = photoFiles[currentPhotoIndex];
});
  // 7. BẤM ĐỂ HIỆN MÃ QR & SAO CHÉP SỐ TÀI KHOẢN (CHÚ RỂ & CÔ DÂU)
  document.querySelectorAll('.qr-reveal-box').forEach((box) => {
    box.addEventListener('click', function () {
      this.classList.add('is-revealed');
    });
  });

  document.querySelectorAll('.copy-acc-btn').forEach((btn) => {
    btn.addEventListener('click', function () {
      const accNum = this.getAttribute('data-acc');
      navigator.clipboard.writeText(accNum).then(() => {
        this.textContent = '✓ Đã sao chép: ' + accNum;
        setTimeout(() => { this.textContent = 'Sao chép STK'; }, 2500);
      });
    });
  });

  // 8. GỬI FORM RSVP & HIỂN THỊ DUY NHẤT LỜI CHÚC RA BÊN NGOÀI
  const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwrkZNVa19n1Ho5cooYeBV1ozk-qnQvD9nIxfQD0-Hv8qRQInzaQoz2uHWRMMjt2OX28w/exec';
  const rsvpForm = document.getElementById('rsvpForm');
  const formStatus = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');
  const wishWall = document.getElementById('wishWall');
  const wishList = document.getElementById('wishList');

  function appendWishToWall(text, toTop = false) {
    if (!text || !text.trim() || !wishList || !wishWall) return;
    wishWall.style.display = 'block';
    const item = document.createElement('div');
    item.className = 'wish-item';
    item.textContent = '“' + text.trim() + '”';
    if (toTop) wishList.prepend(item);
    else wishList.appendChild(item);
  }

  // Tải danh sách lời chúc từ Google Sheets khi mở thiệp
  if (!GOOGLE_SCRIPT_URL.startsWith('DÁN_LINK')) {
    fetch(GOOGLE_SCRIPT_URL)
      .then((res) => res.json())
      .then((wishes) => {
        if (Array.isArray(wishes)) {
          wishes.forEach((w) => appendWishToWall(w, false));
        }
      })
      .catch(() => {});
  }

  if (rsvpForm) {
    rsvpForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(rsvpForm);
      const newWish = String(formData.get('wish') || '').trim();

      if (GOOGLE_SCRIPT_URL.startsWith('DÁN_LINK')) {
        if (newWish) appendWishToWall(newWish, true);
        formStatus.textContent = 'Cảm ơn bạn đã gửi lời chúc!';
        rsvpForm.reset();
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Đang gửi...';
      try {
        await fetch(GOOGLE_SCRIPT_URL, { method: 'POST', mode: 'no-cors', body: formData });
        if (newWish) appendWishToWall(newWish, true);
        formStatus.textContent = 'Cảm ơn bạn! Gia đình đã nhận được xác nhận.';
        rsvpForm.reset();
      } catch (err) {
        formStatus.textContent = 'Có lỗi kết nối, bạn vui lòng thử lại nhé!';
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Gửi Xác Nhận';
      }
    });
  }
});
