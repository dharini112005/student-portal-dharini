
async function submitForm(){
 let name=document.getElementById('name').value;
 let email=document.getElementById('email').value;
 let message=document.getElementById('message').value;

 await fetch('/api/data',{
  method:'POST',
  headers:{'Content-Type':'application/json'},
  body:JSON.stringify({name,email,message})
 });

 alert('Submitted Successfully');
}

async function loadData(){
 let res=await fetch('/api/data');
 let data=await res.json();
 let div=document.getElementById('list');
 div.innerHTML='';
 data.contacts.forEach(d=>{
  div.innerHTML+=`<div class="card">${d.name} | ${d.email} | ${d.message}</div>`;
 });
}
