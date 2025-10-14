document.addEventListener('DOMContentLoaded',()=>{
  const toggle=document.querySelector('#nav-toggle'); const nav=document.querySelector('#nav'); const dropdown=document.querySelector('.dropdown'); const ddButton=dropdown?dropdown.querySelector('button'):null;
  if(toggle&&nav){toggle.addEventListener('click',()=>{nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', nav.classList.contains('open'));});}
  if(ddButton&&dropdown){ddButton.addEventListener('click',()=>{const ex=dropdown.getAttribute('aria-expanded')==='true'; dropdown.setAttribute('aria-expanded', String(!ex));}); document.addEventListener('click',e=>{if(!dropdown.contains(e.target)) dropdown.setAttribute('aria-expanded','false');});}
  const forms=document.querySelectorAll('form'); forms.forEach(f=>{f.addEventListener('submit',e=>{if(!f.checkValidity()){e.preventDefault(); f.classList.add('was-validated'); showToast('Por favor, corrija os campos destacados.');}})});
});
function showToast(message){let t=document.querySelector('.toast'); if(!t){t=document.createElement('div'); t.className='toast'; document.body.appendChild(t);} t.textContent=message; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),3000);}
function openModal(id){const b=document.getElementById(id); if(b){b.classList.add('open');}}
function closeModal(id){const b=document.getElementById(id); if(b){b.classList.remove('open');}}