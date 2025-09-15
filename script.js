// Contact form handler

document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("contactForm");

  const formMessage = document.getElementById("formMessage");

  form.addEventListener("submit", (e) => {

    e.preventDefault();

    formMessage.textContent = "✅ Thank you! Your message has been sent.";

    formMessage.classList.remove("hidden");

    // Reset form

    form.reset();

  });

});