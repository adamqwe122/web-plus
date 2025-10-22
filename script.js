// Preloader
window.addEventListener('load', () => {
  document.getElementById('preloader').style.display = 'none';
});

// Smooth scroll navbar
document.querySelectorAll('header nav a').forEach(link => {
  link.addEventListener('click', function(e){
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({behavior:'smooth'});
  });
});

// Learn More Button
document.getElementById('learnMoreBtn').addEventListener('click',()=>{
  document.getElementById('about').scrollIntoView({behavior:'smooth'});
});

// Contact Form
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  if(name && email && message){
    alert(`شكرا لك ${name}! تم استلام رسالتك.`);
    this.reset();
  } else alert('يرجى ملء جميع الحقول.');
});

// Pricing Buttons
document.querySelectorAll('.pricing-card button').forEach(btn=>{
  btn.addEventListener('click',()=>{alert('تم اختيار الخطة، شكرًا لك!');});
});

// Dark Mode Toggle
const toggleThemeBtn = document.getElementById('toggleTheme');
if(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) document.body.classList.add('dark');
toggleThemeBtn.addEventListener('click', ()=>{document.body.classList.toggle('dark');});

// Fade-in & Fade-up animations on scroll
const faders = document.querySelectorAll('.fade-in, .fade-up');
const appearOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
const appearOnScroll = new IntersectionObserver(function(entries, observer){
  entries.forEach(entry => {
    if(!entry.isIntersecting) return;
    entry.target.style.opacity = 1;
    entry.target.style.transform = "translateY(0px)";
    observer.unobserve(entry.target);
  });
}, appearOptions);
faders.forEach(fader => { appearOnScroll.observe(fader); });

// Features Slider Auto Scroll
const slider = document.querySelector('.features-slider');
let scrollAmount = 0;
function autoSlide(){
  if(!slider) return;
  scrollAmount += 1;
  if(scrollAmount > slider.scrollWidth - slider.clientWidth) scrollAmount = 0;
  slider.scrollTo({left:scrollAmount, behavior:'smooth'});
  requestAnimationFrame(autoSlide);
}
autoSlide();
