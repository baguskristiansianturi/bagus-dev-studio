(() => {
 const menuButton=document.querySelector('.menu-toggle');
 const nav=document.querySelector('.nav');
 menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.innerHTML=open?'<svg><use href="#i-close"/></svg>':'<svg><use href="#i-menu"/></svg>';});
 nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');if(menuButton)menuButton.innerHTML='<svg><use href="#i-menu"/></svg>';}));
 const track=document.querySelector('.fleet-track');
 const cards=[...document.querySelectorAll('.car-card')];
 const count=document.querySelector('.fleet-count');
 let index=0;
 const gap=()=>window.matchMedia('(max-width:480px)').matches?14:22;
 const step=()=>cards[0]?.getBoundingClientRect().width+gap()||0;
 const visible=()=>window.matchMedia('(max-width:480px)').matches?1:window.matchMedia('(max-width:800px)').matches?2:3;
 const update=()=>{const max=Math.max(0,cards.length-visible());index=Math.max(0,Math.min(index,max));if(track)track.style.transform='translate3d('+(-index*step())+'px,0,0)';if(count)count.innerHTML='<b>'+String(index+1).padStart(2,'0')+'</b> / '+String(cards.length).padStart(2,'0');};
 document.querySelector('.slider-next')?.addEventListener('click',()=>{index++;update();});
 document.querySelector('.slider-prev')?.addEventListener('click',()=>{index--;update();});
 let resizeTimer;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(update,100);});
 const sections=[...document.querySelectorAll('main section[id],header[id]')];
 const links=[...document.querySelectorAll('.nav-link')];
 if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){links.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+entry.target.id));}}),{rootMargin:'-35% 0px -55% 0px'});sections.forEach(section=>observer.observe(section));}
 update();
})();