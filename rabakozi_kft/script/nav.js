const hamburgerButton = document.getElementById('hamburgerButton');
const hamburgerMenu = document.getElementById('hamburger-menu');
const hamburgerMenuLinks = hamburgerMenu.getElementsByTagName("a");

// A menü nyitott vagy zárt állapotának beállítása
function setMenuOpen(isOpen) {
  hamburgerMenu.classList.toggle('is-open', isOpen);
  hamburgerButton.classList.toggle('active', isOpen);
}

/*A hamburger gomb kattintásakor megnézzük, nyitva van-e a menü, majd az ellenkező állapotot állítjuk be. Ez nyitja és zárja is a menüt.*/
hamburgerButton.addEventListener('click', () => {
  setMenuOpen(!hamburgerMenu.classList.contains('is-open'));
});

for (const element of hamburgerMenuLinks) {
  element.addEventListener('click', () => setMenuOpen(false));
}

// A menü bezárása, ha a felhasználó a menün kívülre kattint
document.addEventListener('click', (event) => {
  if 
  (
    hamburgerMenu.classList.contains('is-open') &&
    !hamburgerMenu.contains(event.target) &&
    !hamburgerButton.contains(event.target)
  ) 
  {
    setMenuOpen(false);
  }
});

// VILÁGOS / SÖTÉT MÓD GOMB //
//---------------------------//

// "" = dark ---> localStorage így menti el a theme kulcs alatt


const root = document.getElementsByTagName("html")[0]
const lightmodeButton = document.getElementById("lightmodeButton")
const darkmodeButton = document.getElementById("darkmodeButton")
const themeButtonWrapper = document.getElementById("themeButton-wrapper")

const logo = document.querySelector("#nav-logo img")

//BEÁLLÍTÁS AZ OLDAL BETÖLTÉSEKOR 

//csak akkor állítsa be, ha van értéke (ha még nem létezne akkor null értéket adna hozzá)
let savedTheme = localStorage.getItem("theme")
if(savedTheme){root.dataset.theme = localStorage.getItem("theme")}

//GOMB BEÁLLÍTÁSA BETÖLTÉSKOR

//localStorage.getItem("theme") ? themeButtonImg.src = "./pics/darkmode-icon.svg": themeButtonImg.src = "./pics/lightmode-icon.svg" ;

//LOGO BEÁLLÍTÁSA BETÖLTÉSKOR
if(savedTheme === "light"){logo.src = "./pics/logo-lightmode.svg"}
else{logo.src = "./pics/logo.svg"}

//CSÚSZKA BEÁLLÍTÁSA BETÖLTÉSKOR
if(savedTheme === "" || savedTheme === null){
  let divWidth = Number(themeButtonWrapper.style.width)
  //ELTOLJUK A CSÁSZKÁT BALSZÉLRE. 50 = SZÉLESSÉG + A FELE, ÍGY A KÖZÉPPONTBAN LESZ. Ez pl. 85px szélesség esetén 50-85 = -35px, ami a bal szélre tolja a csúszkát.
  themeButtonWrapper.style.setProperty("--before-right", `${(50 - divWidth)}px`)
}
else{
  let divWidth = Number(themeButtonWrapper.style.width)
  //ELTOLJUK A CSÁSZKÁT JOBBSZÉLRE. Itt csak a szélessége kell, hogy a jobb szélén legyen.
  themeButtonWrapper.style.setProperty("--before-right", `${(divWidth)}px`)
}


//TÉMA ÉS GOMB ÁLLÍTÁSA GOMBNYOMÁSKOR
lightmodeButton.onclick = () =>{

  //TÉMA VÁLTÁSA
  
  root.dataset.theme = "light"
  localStorage.setItem("theme","light")


  //LOGO VÁLTÁSA
  logo.src = "./pics/logo-lightmode.svg"

  //CSÚSZKA ÁLLÍTÁSA
  let divWidth = Number(themeButtonWrapper.style.width)
  themeButtonWrapper.classList.add("active-theme")
  //működik a wrapperre állítva mert a pseudo elem örökli a wrapper változóit így a pseudo elem is tudja használni a --before-right-active változót.
  //a setproperty változót állít be egy adott css változóhoz ami a pseudo elemnek van beállítva így a pseudo elem jobbra tolódik.
  themeButtonWrapper.style.setProperty("--before-right-active", `${divWidth}px`)

}

darkmodeButton.onclick = () =>{

  //TÉMA VÁLTÁSA
  
  root.dataset.theme = ""
  localStorage.setItem("theme","")

  
  //LOGO VÁLTÁSA
  logo.src = "./pics/logo.svg"
  
  //CSÚSZKA ÁLLÍTÁSA
  let divWidth = Number(themeButtonWrapper.style.width)
  themeButtonWrapper.classList.add("active-theme")
  themeButtonWrapper.style.setProperty("--before-right-active", `${(50 - divWidth)}px`)

}