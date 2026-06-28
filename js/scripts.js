// Simple contact form handler (placeholder)
// Replace with Netlify Forms, Formspree, or server-side handler for production.
document.getElementById('contactForm')?.addEventListener('submit', function (e) {
  e.preventDefault();
  // Basic validation example
  const name = this.name?.value?.trim();
  const email = this.email?.value?.trim();
  if (!name || !email) {
    alert('Please provide your name and email.');
    return;
  }
  alert('Thank you — your message has been prepared. Replace this with a server-side form handler or Netlify/Forms integration.');
  this.reset();
});
