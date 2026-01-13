function toggleDesc(id) {
  const desc = document.getElementById(id);
  if(desc.style.display === "none" || desc.style.display === "") {
    desc.style.display = "block";
  } else {
    desc.style.display = "none";
  }
}

const addCartButtons = document.querySelectorAll('.addCartBtn');
addCartButtons.forEach(button => {
  button.addEventListener('click', () => {
    alert('Product added to cart!');
  });
});

const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  if(name === '' || email === '') {
    alert('Please fill out all fields!');
  } else {
    alert(`Thank you, ${name}! We will contact you at ${email}.`);
    this.reset();
  }
});

const menuBtn = document.getElementById('menuBtn');
const navMenu = document.getElementById('navMenu');
menuBtn.addEventListener('click', () => {
  navMenu.classList.toggle('hidden');
});
