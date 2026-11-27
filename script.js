const menuButton=document.getElementById('menu-btn');
const menu=document.getElementById('nav-menu');
menuButton.addEventListener('click',()=>{menu.classList.toggle('open');menuButton.textContent=menu.classList.contains('open')?'✕':'☰';});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');menuButton.textContent='☰';}));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));