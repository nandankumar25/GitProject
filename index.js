let button=document.getElementById('btn');
button.addEventListener("click",()=>{
   alert("Hi, welcome to the website")
})

let para=document.getElementById('para');
para.addEventListener("mouseenter",()=>{
  para.style.color="blue";
})

let login=document.getElementById('login');
login.addEventListener('click',()=>{
   alert("login featue created")
})

let hed=document.getElementById('hed');
let button2=document.getElementById('btn2');
button2.addEventListener('click',()=>{
     hed.textContent="GoodMorning";
     
})

console.log("pyment function successfully created");