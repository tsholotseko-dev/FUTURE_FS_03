// Nav scroll
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  }, {passive:true});

  // Hamburger
  const ham = document.getElementById('ham');
  const nl  = document.getElementById('navLinks');
  ham.addEventListener('click', () => {
    nl.classList.toggle('open');
    const o = nl.classList.contains('open');
    ham.children[0].style.transform = o ? 'rotate(45deg) translate(5px,5px)':'';
    ham.children[1].style.opacity   = o ? '0':'1';
    ham.children[2].style.transform = o ? 'rotate(-45deg) translate(5px,-5px)':'';
  });
  nl.querySelectorAll('a').forEach(a => a.addEventListener('click',()=>{
    nl.classList.remove('open');
    ham.children[0].style.transform='';
    ham.children[1].style.opacity='1';
    ham.children[2].style.transform='';
  }));

  // Scroll reveal
  const io = new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)} });
  },{threshold:.1});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // Toast
  function showToast(msg){
    const t=document.getElementById('toast');
    t.textContent=msg;
    t.style.transform='translateY(0)';t.style.opacity='1';
    clearTimeout(t._t);
    t._t=setTimeout(()=>{t.style.transform='translateY(70px)';t.style.opacity='0'},2400);
  }

  // Favourite
  function toggleFav(btn){
    btn.classList.toggle('fav-on');
    showToast(btn.classList.contains('fav-on') ? 'Added to favourites' : 'Removed from favourites');
  }

  // Cart
  function addCart(){
    showToast('Added to your order');
  }