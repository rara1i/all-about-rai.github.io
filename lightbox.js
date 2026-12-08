(function () {
  var overlay = document.createElement('div');
  overlay.className = 'lightbox';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Photo viewer');
  overlay.innerHTML = '<button class="lb-close" type="button" aria-label="Close photo">Close ✕</button><img alt="">';
  document.body.appendChild(overlay);

  var big = overlay.querySelector('img');
  var closeBtn = overlay.querySelector('.lb-close');
  var last = null;

  function openPhoto(img, trigger) {
    big.src = img.src;
    big.alt = img.alt;
    overlay.classList.add('on');
    last = trigger;
    closeBtn.focus();
  }

  function closePhoto() {
    overlay.classList.remove('on');
    big.removeAttribute('src');
    if (last) last.focus();
  }

  document.querySelectorAll('.photo').forEach(function (box) {
    var img = box.querySelector('img');
    if (!img) return;

    var tag = document.createElement('span');
    tag.className = 'click-tag';
    tag.textContent = 'Click here';
    tag.setAttribute('aria-hidden', 'true');
    box.appendChild(tag);

    box.setAttribute('role', 'button');
    box.setAttribute('aria-label', 'Open photo: ' + img.alt);
    box.addEventListener('click', function () { openPhoto(img, box); });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openPhoto(img, box);
      }
    });
  });

  overlay.addEventListener('click', function (e) {
    if (e.target !== big) closePhoto();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('on')) closePhoto();
  });
})();