const body=document.body, vision=document.querySelector('#vision');
const setVisionState=(on)=>{
  body.classList.toggle('high-contrast',on);
  localStorage.setItem('vision',on?'on':'off');
  vision?.setAttribute('aria-pressed',on?'true':'false');
  vision?.setAttribute('title',on?'Обычная версия':'Версия для слабовидящих');
  vision?.setAttribute('aria-label',on?'Выключить версию для слабовидящих':'Включить версию для слабовидящих');
};
setVisionState(localStorage.getItem('vision')==='on');
vision?.addEventListener('click',()=>setVisionState(!body.classList.contains('high-contrast')));
const menu=document.querySelector('.menu-btn'), nav=document.querySelector('#menu');
menu?.addEventListener('click',()=>{nav.classList.toggle('open');menu.setAttribute('aria-expanded',nav.classList.contains('open'))});
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.querySelectorAll('[data-category]').forEach(x=>x.hidden=b.dataset.filter!=='Все'&&x.dataset.category!==b.dataset.filter)}));
