let upButton = document.getElementById("up_button")

upButton.addEventListener("click",()=>{
    
    window.scrollTo({
        top:0,
        behavior:"smooth"
    })
})

window.onscroll=()=>{
    if (document.body.scrollTop>500 || document.documentElement.scrollTop > 500) {
        
        upButton.style.display="block"
    }
    else{
        upButton.style.display="none"
    }
}

const ring = document.querySelector(' .ring');
const C = 144.5; // 2·π·23

addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  const p = max > 0 ? scrollY / max : 0;
  ring.style.strokeDashoffset = C * (1 - p);
}, { passive: true });