// Typing effect
const text = ["a Web Developer", "a Designer", "a Creator"];
let count = 0;
let index = 0;
let currentText = '';
let letter = '';
const typedText = document.querySelector('.typed-text');

function type() {
  if (count === text.length) {
    count = 0;
  }
  currentText = text[count];
  letter = currentText.slice(0, ++index);

  typedText.textContent = letter;

  if (letter.length === currentText.length) {
    count++;
    index = 0;
    setTimeout(type, 1500);
  } else {
    setTimeout(type, 100);
  }
}

document.addEventListener('DOMContentLoaded', type);

// Contact form (basic)
const form = document.getElementById('contact-form');
form.addEventListener('submit', function (e) {
  e.preventDefault();
  alert("Thank you for your message!");
  form.reset();
});