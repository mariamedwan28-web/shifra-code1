function toggleMenu() {
    let menu = document.getElementById("navLinks");
    if (menu.style.display === "flex") {
        menu.style.display = "none";
    } else {
        menu.style.display = "flex";
    }
}

// Portfolio Modal
function openModal(src) {
    let modal = document.getElementById("modal");
    let modalImg = document.getElementById("modal-img");
    modalImg.src = src;
    modal.style.display = "flex";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}
// small helpers
function qs(id){ return document.getElementById(id); }
function on(sel,fn){ document.querySelectorAll(sel).forEach(el=>el.addEventListener('click',fn)); }

// nav toggle for mobile
const navToggles = document.querySelectorAll('.nav-toggle');
navToggles.forEach(btn=>{
  btn.addEventListener('click', ()=> {
    const nav = btn.closest('.header-inner').querySelector('.nav') || document.getElementById('nav');
    if(nav) nav.classList.toggle('show');
  });
});

// set years
[ 'year','year2','year3','year4','year5' ].forEach(id=>{ let el = qs(id); if(el) el.textContent = new Date().getFullYear(); });

// BOOKING FORM (page)
const bookingForm = qs('bookingForm');
if(bookingForm){
  bookingForm.addEventListener('submit', function(e){
    e.preventDefault();
    const name = qs('name').value.trim();
    const phone = qs('phone').value.trim();
    const email = qs('email').value.trim();
    const course = qs('course').value;
    if(!name || !phone || !email || !course){ alert('Please fill all fields'); return; }
    const booking = { id: 'bk_'+Date.now(), name, phone, email, course, createdAt: new Date().toISOString() };
    const arr = JSON.parse(localStorage.getItem('shifra_bookings') || '[]');
    arr.push(booking);
    localStorage.setItem('shifra_bookings', JSON.stringify(arr));
    const s = qs('successMsg'); if(s){ s.style.display='block'; setTimeout(()=> s.style.display='none',3000); }
    bookingForm.reset();
  });
}

// CONTACT FORM
const contactForm = qs('contactForm');
if(contactForm){
  contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    const s = qs('contactSuccess'); if(s){ s.style.display='block'; setTimeout(()=> s.style.display='none',3000); }
    contactForm.reset();
  });
}

// PORTFOLIO MODAL
const imgModal = qs('imgModal');
const modalImage = qs('modalImage');
if(modalImage){
  document.querySelectorAll('.gallery-img').forEach(img=>{
    img.addEventListener('click', ()=> {
      modalImage.src = img.src;
      if(imgModal) imgModal.setAttribute('aria-hidden','false');
    });
  });
}
if(imgModal){
  imgModal.addEventListener('click', (e)=> {
    if(e.target === imgModal) imgModal.setAttribute('aria-hidden','true');
  });
  imgModal.querySelectorAll('.modal-close').forEach(b=> b.addEventListener('click', ()=> imgModal.setAttribute('aria-hidden','true')));
}

