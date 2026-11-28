// Đổi ảnh màn hình Tango theo nút đang chọn
(function () {
  var img = document.querySelector('[data-shot]');
  var url = document.querySelector('[data-url]');
  var buttons = document.querySelectorAll('.tabs button');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.getAttribute('aria-pressed') === 'true') return;
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      img.classList.add('swap');
      var next = new Image();
      next.onload = function () {
        img.src = btn.dataset.src;
        img.alt = btn.dataset.alt;
        url.textContent = 'tango-cno8.onrender.com/' + btn.dataset.path;
        img.classList.remove('swap');
      };
      next.src = btn.dataset.src;
    });
  });
  // Tải trước các ảnh còn lại để bấm là đổi ngay
  window.addEventListener('load', function () {
    buttons.forEach(function (b) { new Image().src = b.dataset.src; });
  });
})();

// Viền dưới thanh đầu trang khi đã cuộn
(function () {
  var header = document.querySelector('.site-header');
  var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// Chưa có file cv.pdf thì ẩn nút "Tải CV" để không ra trang 404
(function () {
  var links = document.querySelectorAll('[data-cv]');
  if (!links.length) return;
  fetch('cv.pdf', { method: 'HEAD' })
    .then(function (r) { if (!r.ok) throw new Error(); })
    .catch(function () { links.forEach(function (a) { a.hidden = true; }); });
})();
