(()=> {
  const button=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.main-nav');
  button?.addEventListener('click',()=>{const open=nav.classList.toggle('open');button.setAttribute('aria-expanded',String(open));});
  nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');button?.setAttribute('aria-expanded','false');}));


  const activityTrack=document.querySelector('#activity-track');
  const activityCards=activityTrack?[...activityTrack.querySelectorAll('.activity-card')]:[];
  const activityPrev=document.querySelector('[data-activity-prev]');
  const activityNext=document.querySelector('[data-activity-next]');
  let activityTimer=null,activityPauseUntil=0;
  const activityStep=()=>{const card=activityCards[0];return card?card.getBoundingClientRect().width+(parseFloat(getComputedStyle(activityTrack).gap)||16):0;};
  const activityMove=direction=>{
    if(!activityTrack)return;
    const max=activityTrack.scrollWidth-activityTrack.clientWidth;
    if(direction>0&&activityTrack.scrollLeft>=max-4)activityTrack.scrollTo({left:0,behavior:'smooth'});
    else if(direction<0&&activityTrack.scrollLeft<=4)activityTrack.scrollTo({left:max,behavior:'smooth'});
    else activityTrack.scrollBy({left:direction*activityStep(),behavior:'smooth'});
    activityPauseUntil=Date.now()+5500;
  };
  activityPrev?.addEventListener('click',()=>activityMove(-1));
  activityNext?.addEventListener('click',()=>activityMove(1));
  activityTrack?.addEventListener('pointerdown',()=>{activityPauseUntil=Date.now()+5500;});
  activityTrack?.addEventListener('focusin',()=>{activityPauseUntil=Date.now()+5500;});
  if(activityTrack&&activityCards.length>1){
    activityTimer=window.setInterval(()=>{
      if(document.hidden||Date.now()<activityPauseUntil)return;
      const max=activityTrack.scrollWidth-activityTrack.clientWidth;
      if(activityTrack.scrollLeft>=max-4)activityTrack.scrollTo({left:0,behavior:'smooth'});
      else activityTrack.scrollBy({left:activityStep(),behavior:'smooth'});
    },2500);
  }

  // Configure these after the official BDM Instagram account is authorized.
  const INSTAGRAM_FEED_URL='';
  const INSTAGRAM_PROFILE_URL='https://www.instagram.com/bdmtrans/';
  const feed=document.querySelector('#instagram-feed');
  const status=document.querySelector('#instagram-status');
  const profileLinks=document.querySelectorAll('[data-instagram-profile]');
  if(INSTAGRAM_PROFILE_URL){profileLinks.forEach(link=>{link.href=INSTAGRAM_PROFILE_URL;});}
  else{profileLinks.forEach(link=>link.hidden=true);}
  if(!feed||!status)return;
  if(!INSTAGRAM_FEED_URL){status.hidden=false;return;}
  if(!/^https:\/\/feeds\.behold\.so\/[a-zA-Z0-9]+$/.test(INSTAGRAM_FEED_URL)){status.textContent='Konfigurasi feed Instagram belum valid.';return;}
  status.textContent='Memuat postingan terbaru…';
  fetch(INSTAGRAM_FEED_URL,{headers:{Accept:'application/json'}}).then(response=>{if(!response.ok)throw new Error('Feed unavailable');return response.json();}).then(data=>{
    const posts=Array.isArray(data.posts)?data.posts.slice(0,6):[];
    if(!posts.length)throw new Error('No posts');
    const fragment=document.createDocumentFragment();
    posts.forEach(post=>{
      if(!post.permalink)return;
      const card=document.createElement('a');card.className='instagram-tile';card.href=post.permalink;card.target='_blank';card.rel='noopener noreferrer';
      const image=document.createElement('img');image.loading='lazy';image.alt=post.altText||((post.prunedCaption||post.caption||'Dokumentasi perjalanan BDM Trans').slice(0,120));
      image.src=post.sizes?.medium?.mediaUrl||post.thumbnailUrl||post.mediaUrl||'';
      if(!image.src)return;
      card.append(image);
      const mark=document.createElementNS('http://www.w3.org/2000/svg','svg');mark.setAttribute('viewBox','0 0 24 24');mark.setAttribute('aria-hidden','true');
      const rect=document.createElementNS('http://www.w3.org/2000/svg','rect');rect.setAttribute('x','3');rect.setAttribute('y','3');rect.setAttribute('width','18');rect.setAttribute('height','18');rect.setAttribute('rx','5');rect.setAttribute('fill','none');rect.setAttribute('stroke','currentColor');rect.setAttribute('stroke-width','1.8');
      const circle=document.createElementNS('http://www.w3.org/2000/svg','circle');circle.setAttribute('cx','12');circle.setAttribute('cy','12');circle.setAttribute('r','4');circle.setAttribute('fill','none');circle.setAttribute('stroke','currentColor');circle.setAttribute('stroke-width','1.8');mark.append(rect,circle);card.append(mark);fragment.append(card);
    });
    if(!fragment.childNodes.length)throw new Error('No usable posts');
    feed.replaceChildren(fragment);status.hidden=true;
  }).catch(()=>{status.textContent='Postingan Instagram belum dapat dimuat. Silakan kunjungi akun resmi BDM Trans.';status.hidden=false;});
})();