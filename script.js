const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.onclick = () => navbar.classList.toggle('active');


const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');
  const icon = item.querySelector('i');

  question.addEventListener('click', () => {
    const isOpen = answer.style.maxHeight;

    faqItems.forEach(other => {
      other.querySelector('.faq-answer').style.maxHeight = null;
      other.querySelector('i').className = 'fa-solid fa-plus';
    });

    if (!isOpen) {
      answer.style.maxHeight = answer.scrollHeight + 'px';
      icon.className = 'fa-solid fa-minus';
    }
  });
});