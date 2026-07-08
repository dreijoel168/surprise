const unlockDate = new Date("2026-08-08T00:00:00");

const locked = document.getElementById("locked");
const unlocked = document.getElementById("unlocked");
const countdown = document.getElementById("countdown");

function updateCountdown(){

const now = new Date();

if(now >= unlockDate){

locked.classList.add("hidden");
unlocked.classList.remove("hidden");

return;
}

const diff = unlockDate - now;

const days = Math.floor(diff/(1000*60*60*24));
const hours = Math.floor((diff%(1000*60*60*24))/(1000*60*60));
const minutes = Math.floor((diff%(1000*60*60))/(1000*60));
const seconds = Math.floor((diff%(1000*60))/1000);

countdown.innerHTML =
`${days}d ${hours}h ${minutes}m ${seconds}s`;

}

setInterval(updateCountdown,1000);
updateCountdown();

const yes = document.getElementById("yes");
const no = document.getElementById("no");
const result = document.getElementById("result");

yes.onclick=()=>{

result.innerHTML="❤️ YAY!! You've made me the happiest person alive! ❤️";

document.body.style.background=
"linear-gradient(135deg,#00c853,#64dd17)";
}

no.onmouseover=()=>{

const x=Math.random()*300-150;
const y=Math.random()*300-150;

no.style.transform=`translate(${x}px,${y}px)`;
}