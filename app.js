cat > frontend/app.js << EOL
const tg=window.Telegram.WebApp;tg.expand();
if(!tg.initDataUnsafe.user){alert("Open from Telegram");tg.close();}
const userId=tg.initDataUnsafe.user.id;
const API="YOUR_RAILWAY_URL";

function load(){
  fetch(`${API}/get-question?user_id=${userId}`)
  .then(r=>r.json()).then(d=>{
    document.getElementById("question").innerText=d.question;
    let o=document.getElementById("options");o.innerHTML="";
    (d.options||[]).forEach(x=>{
      let b=document.createElement("button");
      b.innerText=x;b.onclick=()=>send(x);o.appendChild(b);
    });
  });
}
function send(a){
  fetch(`${API}/submit-answer`,{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({user_id:userId,answer:a})
  }).then(r=>r.json()).then(d=>{
    document.getElementById("result").innerText=d.message;
    setTimeout(load,800);
  });
}
load();
EOL
