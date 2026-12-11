const navWrap=document.querySelector('.nav-wrap');
const navLinks=[...document.querySelectorAll('.nav-links a')];
const menuButton=document.querySelector('.menu-toggle');
const menu=document.querySelector('.nav-links');
const sections=[...document.querySelectorAll('main section[id]')];

function updateNav(){
  navWrap.classList.toggle('scrolled',window.scrollY>20);
  let current='home';
  for(const section of sections){if(window.scrollY>=section.offsetTop-150)current=section.id;}
  navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')===`#${current}`));
}
window.addEventListener('scroll',updateNav,{passive:true});
updateNav();
menuButton.addEventListener('click',()=>{
  const open=menuButton.getAttribute('aria-expanded')!=='true';
  menuButton.setAttribute('aria-expanded',String(open));
  menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  menu.classList.toggle('open',open);
});
navLinks.forEach(link=>link.addEventListener('click',()=>{
  menu.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open navigation');
}));

const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target);}
}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

if(matchMedia('(pointer:fine)').matches){
  const glow=document.querySelector('.cursor-glow');
  window.addEventListener('pointermove',event=>{
    glow.style.left=`${event.clientX}px`;glow.style.top=`${event.clientY}px`;
  },{passive:true});
}else{document.querySelector('.cursor-glow').remove();}

const form=document.querySelector('.contact-form');
const status=document.querySelector('.form-status');
form.addEventListener('submit',event=>{
  event.preventDefault();
  status.className='form-status';
  const data=new FormData(form);
  const name=String(data.get('name')||'').trim();
  const email=String(data.get('email')||'').trim();
  const subject=String(data.get('subject')||'').trim();
  const message=String(data.get('message')||'').trim();
  const validEmail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if(name.length<2||!validEmail||subject.length<3||message.length<10){
    status.textContent='Please complete every field with a valid email and a little more detail.';
    status.classList.add('error');
    const firstInvalid=form.querySelector(':invalid');firstInvalid?.focus();
    return;
  }
  const body=`Hi, I’m ${name}.\n\n${message}`;
  status.textContent='Your email draft is ready to send.';status.classList.add('success');
  window.location.href=`mailto:lishahm89@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
