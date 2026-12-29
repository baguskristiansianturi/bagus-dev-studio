(()=>{
const menuButton=document.querySelector('.menu-toggle'),nav=document.querySelector('.main-nav');
if(menuButton&&nav){
 menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
 nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));
}
const track=document.querySelector('#activity-track'),cards=track?[...track.querySelectorAll('.activity-card')]:[];
const previous=document.querySelector('[data-activity-prev]'),next=document.querySelector('[data-activity-next]');
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
let pauseUntil=0,carouselVisible=!('IntersectionObserver'in window);
const step=()=>{const card=cards[0];return card?card.getBoundingClientRect().width+(parseFloat(getComputedStyle(track).gap)||16):0;};
const move=direction=>{
 if(!track)return;
 const max=Math.max(0,track.scrollWidth-track.clientWidth);
 if(direction>0&&track.scrollLeft>=max-4)track.scrollTo({left:0,behavior:'smooth'});
 else if(direction<0&&track.scrollLeft<=4)track.scrollTo({left:max,behavior:'smooth'});
 else track.scrollBy({left:direction*step(),behavior:'smooth'});
 pauseUntil=Date.now()+5000;
};
previous?.addEventListener('click',()=>move(-1));next?.addEventListener('click',()=>move(1));
track?.addEventListener('pointerdown',()=>{pauseUntil=Date.now()+5000;});
track?.addEventListener('focusin',()=>{pauseUntil=Date.now()+5000;});
track?.addEventListener('mouseenter',()=>{pauseUntil=Date.now()+60000;});
track?.addEventListener('mouseleave',()=>{pauseUntil=Date.now()+1200;});
if(track&&cards.length>1&&!reducedMotion.matches){
 if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{carouselVisible=entries.some(entry=>entry.isIntersecting);},{threshold:.15});observer.observe(track);}
 window.setInterval(()=>{
  if(document.hidden||!carouselVisible||reducedMotion.matches||Date.now()<pauseUntil)return;
  const max=Math.max(0,track.scrollWidth-track.clientWidth);if(max<=4)return;
  if(track.scrollLeft>=max-4)track.scrollTo({left:0,behavior:'smooth'});else track.scrollBy({left:step(),behavior:'smooth'});
 },2500);
}
const feed=document.querySelector('#instagram-feed'),status=document.querySelector('#instagram-status');
const profileLinks=document.querySelectorAll('[data-instagram-profile]');
const feedUrl='',profileUrl='https://www.instagram.com/bdmtrans/';
profileLinks.forEach(link=>{if(profileUrl)link.href=profileUrl;else link.hidden=true;});
if(!feed||!status)return;
if(!feedUrl){status.hidden=false;return;}
if(!/^https:\/\/feeds\.behold\.so\/[a-zA-Z0-9]+$/.test(feedUrl)){status.textContent='Konfigurasi feed Instagram belum valid.';return;}
status.textContent='Memuat postingan terbaru…';
fetch(feedUrl,{headers:{Accept:'application/json'}}).then(response=>{if(!response.ok)throw new Error('Feed unavailable');return response.json();}).then(data=>{
 const posts=Array.isArray(data.posts)?data.posts.slice(0,6):[],fragment=document.createDocumentFragment();
 posts.forEach(post=>{
  if(!post.permalink)return;
  const imageUrl=post.sizes?.medium?.mediaUrl||post.thumbnailUrl||post.mediaUrl;if(!imageUrl)return;
  const card=document.createElement('a');card.className='instagram-tile';card.href=post.permalink;card.target='_blank';card.rel='noopener noreferrer';
  const image=document.createElement('img');image.loading='lazy';image.decoding='async';image.alt=post.altText||'Dokumentasi perjalanan BDM Trans';image.src=imageUrl;
  card.append(image);fragment.append(card);
 });
 if(!fragment.childNodes.length)throw new Error('No usable posts');
 feed.replaceChildren(fragment);status.hidden=true;
}).catch(()=>{status.textContent='Postingan belum dapat dimuat. Kunjungi Instagram resmi BDM Trans.';status.hidden=false;});
})();
