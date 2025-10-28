document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const issue = document.getElementById('issue').value.trim();

  // Validate (basic)
  if (!name || !phone || !issue) return;

  // Send data to WhatsApp
  const whatsappNumber = '918840003296'; // Replace with your number in international format
  const message =
    `New Inquiry from Shivam Mobile Shop:%0AName: ${encodeURIComponent(name)}` +
    `%0APhone: ${encodeURIComponent(phone)}` +
    `%0AIssue: ${encodeURIComponent(issue)}`;

  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${message}`;

  window.open(whatsappURL, '_blank');

  // Show thank you message
  const thankYouEl = document.getElementById('thankYouMessage');
  thankYouEl.hidden = false;
  thankYouEl.classList.add('show');

  // Reset form after showing thank you
  this.reset();

  // Scroll to thank you message smoothly
  thankYouEl.scrollIntoView({ behavior: 'smooth' });
});
