function onlyDigits(v){return v.replace(/\D+/g,'');}
function maskCPF(value){let v=onlyDigits(value).slice(0,11);v=v.replace(/(\d{3})(\d)/,'$1.$2');v=v.replace(/(\d{3})(\d)/,'$1.$2');v=v.replace(/(\d{3})(\d{1,2})$/,'$1-$2');return v;}
function maskCEP(value){let v=onlyDigits(value).slice(0,8);v=v.replace(/(\d{5})(\d)/,'$1-$2');return v;}
function maskPhone(value){let v=onlyDigits(value).slice(0,11);if(v.length>10){v=v.replace(/(\d{2})(\d{5})(\d{4})/,'($1) $2-$3')}else{v=v.replace(/(\d{2})(\d{4})(\d{0,4})/,'($1) $2-$3')}return v.trim();}
document.addEventListener('DOMContentLoaded',()=>{
  const cpf=document.querySelector('#cpf'); const cep=document.querySelector('#cep'); const phone=document.querySelector('#telefone');
  [[cpf,maskCPF],[cep,maskCEP],[phone,maskPhone]].forEach(([el,fn])=>{ if(!el) return; el.addEventListener('input',e=>e.target.value=fn(e.target.value)); el.addEventListener('blur',e=>e.target.value=fn(e.target.value)); });
});