(() => {
 const menuButton=document.querySelector('.menu-toggle');
 const nav=document.querySelector('.main-nav');
 menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
 nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');}));
 const track=document.querySelector('.fleet-track');
 const cards=[...document.querySelectorAll('.fleet-card')];
 let active=0;
 const visible=()=>window.innerWidth<=680?1:window.innerWidth<=900?2:3;
 const move=(direction)=>{const max=Math.max(0,cards.length-visible());active=Math.max(0,Math.min(max,active+direction));const gap=22;const width=cards[0]?.getBoundingClientRect().width||0;track.style.transform=`translateX(-${active*(width+gap)}px)`;const count=document.querySelector('.fleet-pagination');if(count)count.innerHTML=`<b>${String(active+1).padStart(2,'0')}</b> / ${String(cards.length).padStart(2,'0')}`;};
 document.querySelector('.carousel-next')?.addEventListener('click',()=>move(1));
 document.querySelector('.carousel-prev')?.addEventListener('click',()=>move(-1));
 window.addEventListener('resize',()=>move(0));
 const reviews=[
  {quote:'Pelayanan yang ramah dan perjalanan terasa nyaman dari awal sampai akhir. Komunikasi juga jelas, membuat kami merasa tenang selama di Bali.',name:'Cerita pelanggan',place:'Bali Driver Muslim'},
  {quote:'Perjalanan keluarga terasa lebih praktis. Mobil nyaman, supir santun, dan informasi pemesanan disampaikan dengan jelas.',name:'Pengalaman keluarga',place:'Rental mobil di Bali'},
  {quote:'Kami merasa diperhatikan selama perjalanan. Pengalaman yang menyenangkan dan membuat ingin menggunakan layanan ini lagi.',name:'Kesan perjalanan',place:'Bali, Indonesia'}
 ];
 let review=0;
 const showReview=(step)=>{review=(review+step+reviews.length)%reviews.length;const r=reviews[review];document.querySelector('#quote-text').textContent=r.quote;document.querySelector('#quote-name').textContent=r.name;document.querySelector('#quote-location').textContent=r.place;document.querySelector('#quote-count').textContent=`${String(review+1).padStart(2,'0')} / 03`;};
 document.querySelector('.review-next')?.addEventListener('click',()=>showReview(1));
 document.querySelector('.review-prev')?.addEventListener('click',()=>showReview(-1));
})();