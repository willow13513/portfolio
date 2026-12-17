const filterButtons=[...document.querySelectorAll('.filter-button')];
const cards=[...document.querySelectorAll('.photo-card')];
const dialog=document.getElementById('photo-dialog');
const dialogImage=document.getElementById('dialog-image');
const dialogCaption=document.getElementById('dialog-caption');
let visibleCards=cards,activeIndex=0;
filterButtons.forEach(button=>button.addEventListener('click',()=>{
  const filter=button.dataset.filter;
  filterButtons.forEach(b=>{b.classList.toggle('selected',b===button);b.setAttribute('aria-pressed',String(b===button));});
  cards.forEach(card=>card.hidden=filter!=='all'&&card.dataset.category!==filter);
  visibleCards=cards.filter(card=>!card.hidden);
}));
function displayPhoto(index){
  activeIndex=(index+visibleCards.length)%visibleCards.length;
  const card=visibleCards[activeIndex],image=card.querySelector('img');
  dialogImage.src=image.src;dialogImage.alt=image.alt;
  dialogCaption.textContent=card.querySelector('h3').textContent;
}
cards.forEach(card=>card.querySelector('button').addEventListener('click',()=>{
  displayPhoto(visibleCards.indexOf(card));dialog.showModal();
}));
dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.querySelector('.prev').addEventListener('click',()=>displayPhoto(activeIndex-1));
dialog.querySelector('.next').addEventListener('click',()=>displayPhoto(activeIndex+1));
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
dialog.addEventListener('keydown',event=>{
  if(event.key==='ArrowRight'){event.preventDefault();displayPhoto(activeIndex+1);}
  if(event.key==='ArrowLeft'){event.preventDefault();displayPhoto(activeIndex-1);}
});
document.getElementById("year").textContent=new Date().getFullYear();
const copyButton=document.getElementById("copy-email");
copyButton.addEventListener("click",async()=>{
 const status=document.getElementById("copy-status");
 try{await navigator.clipboard.writeText("penguin102@yandex.ru");status.textContent="Email скопирован.";}catch{status.textContent="penguin102@yandex.ru";}
});
document.querySelectorAll('.retouch-compare').forEach(comparison=>{
  const range=comparison.querySelector('input[type="range"]');
  range.addEventListener('input',()=>comparison.style.setProperty('--position',range.value+'%'));
});
