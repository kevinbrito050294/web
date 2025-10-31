// main.js - Guacamayo Records
document.addEventListener('DOMContentLoaded', ()=>{
  const btn = document.querySelectorAll('.btn');
  btn.forEach(b=>b.addEventListener('click', (e)=>{
    const target = e.currentTarget.getAttribute('data-target');
    if(target) window.location.href = target;
  }));
});