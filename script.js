document.addEventListener('DOMContentLoaded', function () {

  // === ЛАЙК ===
  const likeButtons = document.querySelectorAll('.card__btn--like');

  likeButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const countEl = btn.querySelector('.card__count');
      const isLiked = btn.classList.contains('active');

      if (isLiked) {
        btn.classList.remove('active');
        countEl.textContent = parseInt(countEl.textContent) - 1;
      } else {
        btn.classList.add('active');
        countEl.textContent = parseInt(countEl.textContent) + 1;
      }
    });
  });

  // === ИЗБРАННОЕ ===
  const saveButtons = document.querySelectorAll('.card__btn--save');

  saveButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      btn.classList.toggle('active');
    });
  });

});
