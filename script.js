(function(){
const menu=document.getElementById('menu'),nav=document.getElementById('nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus()}});
const categories=['Poster','Reel video','AI Poster','AI Video','Photo shoot','Videograph'];
const photos=Array.isArray(SITE.photos)?SITE.photos:[];
const gallery=document.getElementById('gallery'),filters=document.getElementById('filters'),stories=document.getElementById('stories');
const viewer=document.getElementById('viewer');
document.getElementById('close').onclick=()=>viewer.close();
viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
function card(photo){
 const b=document.createElement('button');b.className='photo';
 const img=document.createElement('img');img.src=photo.src;img.alt=photo.title||photo.category;img.loading='lazy';
 const title=document.createElement('strong');title.textContent=photo.title||photo.category;
 b.append(img,title);b.onclick=()=>{document.getElementById('viewer-img').src=photo.src;document.getElementById('viewer-img').alt=img.alt;document.getElementById('viewer-caption').textContent=title.textContent;viewer.showModal()};
 img.addEventListener('error',()=>b.remove());return b;
}
let active='Бүгд';
function render(){
 filters.replaceChildren();
 ['Бүгд',...categories].forEach(c=>{const b=document.createElement('button');b.textContent=c;b.setAttribute('aria-pressed',String(c===active));b.onclick=()=>{active=c;render()};filters.append(b)});
 gallery.replaceChildren();
 const selected=photos.filter(p=>active==='Бүгд'||p.category===active);
 if(!selected.length){const p=document.createElement('p');p.className='empty';p.textContent='Энэ ангилалд одоогоор зураг нэмээгүй байна.';gallery.append(p)}
 else selected.forEach(p=>gallery.append(card(p)));
}
render();
categories.filter(c=>photos.some(p=>p.category===c)).forEach(c=>{const el=document.createElement('div');el.className='story';const h=document.createElement('h3');h.textContent=c;el.append(h);const items=photos.filter(p=>p.category===c);if(items.length)items.forEach(p=>el.append(card(p)));else{const t=document.createElement('p');t.textContent='Зураг хараахан нэмээгүй.';el.append(t)}stories.append(el)});
const frames=[...document.querySelectorAll('.frame-art')];
photos.slice(0,frames.length).forEach((photo,i)=>{if(!frames.length)return;const img=document.createElement('img');img.src=photo.src;img.alt='';img.onerror=()=>img.remove();frames[i%frames.length].append(img)});
const links=document.getElementById('links');
[['Утас',SITE.phone?'tel:+976'+SITE.phone:'',SITE.phone],['Instagram',SITE.instagram?'https://www.instagram.com/'+SITE.instagram:'',SITE.instagram],['Facebook',SITE.facebook,'Facebook'],['Имэйл',SITE.email&&!SITE.email.endsWith('@example.com')?'mailto:'+SITE.email:'',SITE.email]].forEach(([label,url,value])=>{if(!url)return;const a=document.createElement('a');a.href=url;a.textContent=label+' · '+value+' ↗';links.append(a)});
const skillList=document.getElementById('skill-list');
const skills=Array.isArray(SITE.skills)?SITE.skills:[];
if(skills.length){
 skills.forEach((skill,i)=>{const item=document.createElement('div');item.className='skill-item';const n=document.createElement('small');n.textContent=String(i+1).padStart(2,'0');const name=document.createElement('strong');name.textContent=skill;item.append(n,name);skillList.append(item)});
}else{const empty=document.createElement('p');empty.className='empty';empty.textContent='Програмын жагсаалт хараахан нэмэгдээгүй.';skillList.append(empty)}
document.getElementById('year').textContent=new Date().getFullYear();
})();




