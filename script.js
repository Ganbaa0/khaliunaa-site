(function(){
const menu=document.getElementById('menu'),nav=document.getElementById('nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus()}});
const categories=['Poster','Reel video','AI Poster','AI Video','Photo shoot','Videograph','Logo'];
const photos=Array.isArray(SITE.photos)?SITE.photos:[];
const gallery=document.getElementById('gallery'),filters=document.getElementById('filters');
const viewer=document.getElementById('viewer');
document.getElementById('close').onclick=()=>viewer.close();
viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
function card(photo){
 const b=document.createElement('button');b.className='photo';
 const video=photo.type==='video';
 const media=document.createElement(video?'video':'img');
 if(video){media.src=photo.src+'#t=0.1';media.muted=true;media.preload='metadata';media.playsInline=true;media.setAttribute('aria-label',photo.title)}
 else{media.src=photo.src;media.alt=photo.title||photo.category;media.loading='lazy'}
 const title=document.createElement('strong');title.textContent=photo.title||photo.category;
 b.append(media,title);
 b.onclick=()=>{
  const image=document.getElementById('viewer-img');
  const old=viewer.querySelector('video');if(old){old.pause();old.remove()}
  image.hidden=video;
  if(video){const player=document.createElement('video');player.src=photo.src;player.controls=true;player.playsInline=true;viewer.insertBefore(player,document.getElementById('viewer-caption'))}
  else{image.src=photo.src;image.alt=photo.title||photo.category}
  document.getElementById('viewer-caption').textContent=title.textContent;viewer.showModal();
 };
 media.addEventListener('error',()=>b.remove());return b;
}
viewer.addEventListener('close',()=>{const v=viewer.querySelector('video');if(v){v.pause();v.remove()}});
function flowingGallery(container,items){
 container.replaceChildren();
 if(!items.length){
  const p=document.createElement('p');p.className='empty';p.textContent='Энэ ангилалд одоогоор зураг нэмээгүй байна.';container.append(p);return;
 }
 const track=document.createElement('div');track.className='photo-flow-track';
 for(let copy=0;copy<2;copy++){
  const group=document.createElement('div');group.className='photo-flow-group';
  if(copy)group.setAttribute('aria-hidden','true');
  items.forEach(photo=>{const item=card(photo);if(copy)item.tabIndex=-1;group.append(item)});
  track.append(group);
 }
 track.style.setProperty('--flow-duration',Math.max(24,items.length*5)+'s');
 container.append(track);
}
function mosaicGallery(container,items){
 container.replaceChildren();
 if(!items.length){stillGallery(container,items);return}
 const track=document.createElement('div');track.className='natural-track';
 for(let copy=0;copy<2;copy++){
  const group=document.createElement('div');group.className='natural-group';
  if(copy)group.setAttribute('aria-hidden','true');
  const rows=Array.from({length:3},()=>{const row=document.createElement('div');row.className='natural-row';group.append(row);return row});
  items.forEach((photo,i)=>{const tile=card(photo);if(copy)tile.tabIndex=-1;rows[i%3].append(tile)});
  track.append(group);
 }
 track.style.setProperty('--natural-duration',Math.max(35,items.length*3)+'s');
 container.append(track);
}
let active='Бүгд';
function stillGallery(container,items){
 container.replaceChildren();
 if(!items.length){const p=document.createElement('p');p.className='empty';p.textContent='Энэ ангилалд одоогоор бүтээл нэмээгүй байна.';container.append(p);return}
 const grid=document.createElement('div');grid.className='photo-masonry';
 items.forEach(photo=>grid.append(card(photo)));container.append(grid);
}
function render(){
 filters.replaceChildren();
 ['Бүгд',...categories].forEach(c=>{
  const b=document.createElement('button');b.textContent=c;b.setAttribute('aria-pressed',String(c===active));
  b.onclick=()=>{active=c;render()};filters.append(b)
 });
 const selected=photos.filter(p=>active==='Бүгд'||p.category===active);

 gallery.classList.toggle('is-flowing',active==='Бүгд');

 if(active==='Бүгд'){
  mosaicGallery(gallery,selected);

 }else{
  stillGallery(gallery,selected);

 }
}
render();
const frames=[...document.querySelectorAll('.frame-art')];
photos.filter(p=>p.type!=='video').slice(0,frames.length).forEach((photo,i)=>{if(!frames.length)return;const img=document.createElement('img');img.src=photo.src;img.alt='';img.onerror=()=>img.remove();frames[i%frames.length].append(img)});
const links=document.getElementById('links');
[['Утас',SITE.phone?'tel:+976'+SITE.phone:'',SITE.phone],['Instagram',SITE.instagram?'https://www.instagram.com/'+SITE.instagram:'',SITE.instagram],['Facebook',SITE.facebook,'Facebook'],['Имэйл',SITE.email&&!SITE.email.endsWith('@example.com')?'mailto:'+SITE.email:'',SITE.email]].forEach(([label,url,value])=>{if(!url)return;const a=document.createElement('a');a.href=url;a.textContent=label+' · '+value+' ↗';links.append(a)});
const skillList=document.getElementById('skill-list');
const skills=Array.isArray(SITE.skills)?SITE.skills:[];
const icons={
 'Photoshop':'<rect x="3" y="3" width="42" height="42" rx="8" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="24" y="32" text-anchor="middle" font-size="23" font-weight="700" fill="currentColor">Ps</text>',
 'Illustrator':'<rect x="3" y="3" width="42" height="42" rx="8" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="24" y="32" text-anchor="middle" font-size="23" font-weight="700" fill="currentColor">Ai</text>',
 'After Effects':'<rect x="3" y="3" width="42" height="42" rx="8" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="24" y="32" text-anchor="middle" font-size="22" font-weight="700" fill="currentColor">Ae</text>',
 'Premiere Pro':'<rect x="3" y="3" width="42" height="42" rx="8" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="24" y="32" text-anchor="middle" font-size="22" font-weight="700" fill="currentColor">Pr</text>',
 'Figma':'<path fill="currentColor" d="M24 3H16a8 8 0 0 0 0 16h8V3zm0 0v16h8a8 8 0 0 0 0-16h-8zm0 16h-8a8 8 0 0 0 0 16h8V19zm0 8a8 8 0 1 0 16 0 8 8 0 0 0-16 0zm0 8h-8a8 8 0 1 0 8 8v-8z"/>',
 'Digital Art':'<path d="M8 38l8-20L36 5l7 7-13 20-22 6z M16 18l14 14 M8 38l14-14" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>',
 'Vector Drawing':'<g fill="none" stroke="currentColor" stroke-width="3"><path d="M7 36C7 5 41 5 41 36 M7 13h34 M12 13v13 M36 13v13"/><rect x="3" y="32" width="8" height="8"/><rect x="37" y="32" width="8" height="8"/><rect x="20" y="9" width="8" height="8" fill="#302344"/></g>',
 'ChatGPT':'',
 'Higgsfield':'<path d="M8 8v32 M40 8v32 M8 24h32 M17 8v32 M31 8v32" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'
};
icons.ChatGPT=Array.from({length:6},(_,i)=>'<ellipse cx="24" cy="15" rx="9" ry="12" transform="rotate('+(i*60)+' 24 24)" fill="none" stroke="currentColor" stroke-width="2.8"/>').join('');
skills.forEach(name=>{
 const item=document.createElement('div');item.className='skill-icon';item.setAttribute('role','img');item.setAttribute('aria-label',name);
 const logoFiles={'Photoshop':'photoshop','Illustrator':'illustrator','After Effects':'aftereffects','Premiere Pro':'premierepro','Figma':'figma'};
 if(logoFiles[name]){
  const img=document.createElement('img');img.src='assets/skills/'+logoFiles[name]+'.svg';img.alt='';item.append(img);
 }else{
 item.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+(icons[name]||'<circle cx="24" cy="24" r="16" fill="none" stroke="currentColor" stroke-width="3"/>')+'</svg>';
 }
 skillList.append(item);
});
document.getElementById('year').textContent=new Date().getFullYear();
})();











