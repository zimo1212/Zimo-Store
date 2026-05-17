document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contactForm');

  if (!form) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const platform = document.getElementById('platform').value.trim();
    const details = document.getElementById('details').value.trim();

    if (!name || !platform || !details) {
      alert('يرجى تعبئة جميع الحقول قبل الإرسال.');
      return;
    }

    alert(`شكرًا لك ${name}! تم استلام طلبك لمنصة ${platform}. سنقوم بالتواصل معك قريبًا.`);
    form.reset();
  });
});
