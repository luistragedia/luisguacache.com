const filters=document.querySelector('.he-filters');
filters.hidden=false;
filters.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
filters.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
document.querySelectorAll('.he-card').forEach(a=>a.hidden=i>0&&a.dataset.topic!==b.textContent);
});