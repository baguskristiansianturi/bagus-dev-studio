(()=>{
const menuButton=document.querySelector('.menu-toggle'),nav=document.querySelector('.main-nav');
if(menuButton&&nav){
 menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
 nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));
}
const track=document.querySelector('#fleet-track'),cards=track?[...track.querySelectorAll('.fleet-card')]:[];
const prev=document.querySelector('[data-fleet-prev]'),next=document.querySelector('[data-fleet-next]');
const dots=[...document.querySelectorAll('.fleet-dots i')];
const updateDots=()=>{
 if(!track||!cards.length)return;
 const center=track.scrollLeft+track.clientWidth/2;
 let active=0,best=Infinity;
 cards.forEach((card,index)=>{const distance=Math.abs(card.offsetLeft+card.offsetWidth/2-center);if(distance<best){best=distance;active=index;}});
 dots.forEach((dot,index)=>dot.classList.toggle('active',index===active));
};
const move=direction=>{
 if(!track||!cards.length)return;
 const mobile=window.matchMedia('(max-width:680px)').matches;
 if(mobile){const card=cards[0];const gap=parseFloat(getComputedStyle(track).gap)||12;const step=card.getBoundingClientRect().width+gap;track.scrollBy({left:direction*step,behavior:'smooth'});}
 else track.scrollBy({left:direction*(cards[0].getBoundingClientRect().width+15),behavior:'smooth'});
};
prev?.addEventListener('click',()=>move(-1));next?.addEventListener('click',()=>move(1));
track?.addEventListener('scroll',()=>window.requestAnimationFrame(updateDots),{passive:true});
window.addEventListener('resize',updateDots);updateDots();
})();