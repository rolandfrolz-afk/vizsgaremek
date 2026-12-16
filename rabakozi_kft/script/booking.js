/*CHECKBOX DESIGN*/ 

let serviceCheckboxes = document.querySelectorAll("#form-services-wrapper div input")
let serviceDiv = document.querySelectorAll("#form-services-wrapper div")

for (const checkbox of serviceCheckboxes) {
    checkbox.addEventListener("click",()=>{
        
        checkbox.checked = !checkbox.checked
        
    })
}

for (const div of serviceDiv) {

    div.addEventListener("click",()=>{
        let checkbox = div.querySelector("input")
        
        checkbox.checked = !checkbox.checked
        div.classList.toggle("active-service-div", checkbox.checked)
    })
}

/*TÚL SOK KARAKTER A COMMENT MEZŐBEN*/ 
let bookingComment = document.querySelector("#form-comment")
let bookingCommentErrorOutput = document.querySelector("#form-comment-error")

bookingComment.addEventListener("input", ()=>{
    let comment = bookingComment.value
    if(comment.length >= 150){bookingCommentErrorOutput.textContent = "Max. 150 karakter!";}
    else{bookingCommentErrorOutput.textContent = ""}

   
})


/*NAPTÁR*/ 
const YEAR = 2026
const bookingMonthOutput = document.querySelector("#booking-calendar-month")
const bookingCalendar = document.querySelector("#booking-calendar")

const currentDate = new Date();
let currentYear = currentDate.getFullYear();

let calendarMonths = 
{
    1: ["Január",31],
    2: ["Február",currentYear % 4 === 0 ? 29: 28],
    3: ["Március",31],
    4: ["Április",30],
    5: ["Május",31],
    6: ["Június",30],
    7: ["Július",31],
    8: ["Augusztus",31],
    9: ["Szeptember",30],
    10: ["Október",31],
    11: ["November",30],
    12: ["December",31]

}
let dayNames = ["V", "H", "K","Sze", "CS", "P", "Szo"]
//NAPTÁR ALAPHELYZETE

let currentMonth = currentDate.getMonth() +1
let currentDay = currentDate.getDate()
function setupCurrDate(){
    bookingMonthOutput.textContent = YEAR+" "+calendarMonths[currentMonth][0] 
    //kiszámoljuk mennyivel kell eltolni a napokat, hogy a napszerinti csoportosítás kijöjjön
    //az offsetre azért van szükség, mert a getDay() pl. 0-ként a vasárnapot számolja, de nekünk azt 6-tal kéne eltolni
    //ezt számolja ki az offset, hogy mennyivel kelljen eltolni
    let firstDay = new Date(`${YEAR}.${currentMonth}.1`).getDay()
    let offset = (firstDay + 6) % 7
    console.log(offset)
    for (let index = 0; index < offset; index++) {
        //üres divekkel toljuk el
        bookingCalendar.innerHTML += `<div class="unavailableDay"></div>`
        
    }
    
    for (let index = 1; index <= calendarMonths[currentMonth][1]; index++) {
        //milyen napra esik
        let d = new Date(`${YEAR}.${currentMonth}.${index}`)
        let dayName = dayNames[d.getDay()]
    
        //a korábbi napokat elhalványítjuk és ki is kapcsoljuk
        let className = ""
        if(index < currentDay){className = "unavailableDay"}
        if(d.getDay() === 0){className = "unavailableDay"}

        if(index === currentDay){
            bookingCalendar.innerHTML += 
            `
            <div class="${className}" id="date_${YEAR}-${currentMonth}-${index}">
                <p>${index}</p>
                <span id="booking-current-day-icon"></span>
            </div>
            `
            continue;
        }

        bookingCalendar.innerHTML += 
        `
        <div class="${className}" id="date_${YEAR}-${currentMonth}-${index}">
            <p>${index}</p>
        </div>
        `
    }
    daySelection()

}
setupCurrDate()

/*
let table = document.querySelector("#booking-calendar tbody")

for (let i = 1; i <= calendarMonths[currentMonth][1]; i++) {
    let row = `<tr>`
    for (let j = 1; j <= 7; j++) {
        row+= `<td>${j}</td>`
        
    }
    row += "</td>"
    table.innerHTML += row
    
}*/

/*NAPOK KIVÁLASZTÁSA*/

let selectedDayId = null

function daySelection(){
    let days = document.querySelectorAll("#booking-calendar div")
    
    for (const day of days) {
        day.addEventListener("click", ()=>{
            
            //a kiválasztott nap id-ját (magát a dátumot) elmentjük egy változóba
            selectedDayId = day.id
            
            //leszedjük mindegyikről a kiválasztást jelző designt, hogy csak 1-et lehessen kiválasztani egyszerre
            for (const unactiveDay of days) {
                //abban az esetben ne legyen leszedve a design, ha a megnyomott nap és a kitörölendő megegyezik
                if(unactiveDay === day){continue}
                unactiveDay.classList.remove("booking-active-day")
                
            }
            //amelyik már elmúlt nap azt ne lehessen kiválasztani
            if(day.classList.contains("unavailableDay"))
            {
                bookingTimeWrapper.innerHTML = "";
                bookingTimeTitle.style.display = "none"
                return
                
            }
            day.classList.toggle("booking-active-day")
            //ha nincs kiválasztva semmi akkor lenullázzuk a változót
            if(!day.classList.contains("booking-active-day")){selectedDayId = null}
            console.log(selectedDayId)
            
            // IDŐPONTOK MEGJELENÍTÉSE
            renderBookingTimes(selectedDayId)
        })
    }

}

/*NAPOK KIRAJZOLÁSA*/
function calendarRender(){
    //kiszámoljuk mennyivel kell eltolni a napokat, hogy a napszerinti csoportosítás kijöjjön
    //az offsetre azért van szükség, mert a getDay() pl. 0-ként a vasárnapot számolja, de nekünk azt 6-tal kéne eltolni
    //ezt számolja ki az offset, hogy mennyivel kelljen eltolni
    let firstDay = new Date(`${YEAR}.${month}.1`).getDay()
    let offset = (firstDay + 6) % 7
    console.log(offset)
    for (let index = 0; index < offset; index++) {
        //üres divekkel toljuk el
        bookingCalendar.innerHTML += `<div class="unavailableDay"></div>`
        
    }

    for (let index = 1; index <= calendarMonths[month][1]; index++) {
        //milyen napra esik
        let d = new Date(`${YEAR}.${month}.${index}`)
        let dayName = dayNames[d.getDay()]

        let className = ""
        if(d.getDay() === 0){className = "unavailableDay"}
        
        

        bookingCalendar.innerHTML += 
        `
        <div id="date_${YEAR}-${month}-${index}" class="${className}">
            <p>${index}</p>
        </div>
        `
    }
    bookingMonthOutput.textContent = YEAR+" "+calendarMonths[month][0]
    
}



/*ELŐRE ÉS VISSZA GOMB*/

let calendarBackBtn = document.querySelector("#calendar-back-btn")
let calendarForwardBtn = document.querySelector("#calendar-forward-btn")

let month = currentMonth    

calendarForwardBtn.addEventListener("click",()=>{
    calendarBackBtn.disabled = false
    calendarBackBtn.classList.remove("disabled-calendar-btn")

    if(month === 12){
        calendarForwardBtn.disabled = true
        calendarForwardBtn.classList.add("disabled-calendar-btn")
        return
    }
    bookingCalendar.innerHTML = ""
    month++
    if(month === currentMonth){
        setupCurrDate()
        return
    }
    //NAPOK KIRAJZOLÁSA
    calendarRender()
    

    /*NAPOK KIVÁLASZTÁSA*/
    daySelection()

})

calendarBackBtn.addEventListener("click",()=>{
    calendarForwardBtn.disabled = false
    calendarForwardBtn.classList.remove("disabled-calendar-btn")

    if(month === 1){
        calendarBackBtn.disabled = true
        calendarBackBtn.classList.add("disabled-calendar-btn")
        return
    }
    bookingCalendar.innerHTML = ""
    month--
    
    if(month === currentMonth){
        setupCurrDate()
        return
    }
    //NAPOK KIRAJZOLÁSA
    calendarRender()
    
    
    /*NAPOK KIVÁLASZTÁSA*/
    daySelection()
})


/*IDŐPONT MEGJELENÍTÉSE*/
const bookingTimeWrapper = document.querySelector("#booking-calendar-time-wrapper")
const bookingTimeTitle = document.querySelector("#booking-calendar-time-title")

let bookingTimes = 
{
    workday: ["8:00","8:30","9:00","9:30","10:00","10:30","11:00","11:30",
        "12:00", "12:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"
    ],
    saturday: ["8:00","8:30","9:00","9:30","10:00","10:30","11:00","11:30"]
}

let selectedTimeId = null

function renderBookingTimes(dateId){
    if(dateId === null){
        bookingTimeWrapper.innerHTML = ""
        bookingTimeTitle.style.display = "none"
        return
    }
    let selectedDate = new Date(dateId.split("_")[1])
    let dayNum = selectedDate.getDay()

    bookingTimeWrapper.innerHTML = ""
    bookingTimeTitle.style.display = "block"
    //szombat száma: 6

    if(dayNum === 6){
        for (let index = 0; index < bookingTimes.saturday.length; index++) {
            bookingTimeWrapper.innerHTML += 
            `
            <div class="booking-calendar-time" id="time_${bookingTimes.saturday[index]}">
                <p>${bookingTimes.saturday[index]}</p>
            </div>
            `
        }
    }
    else{
        for (let index = 0; index < bookingTimes.workday.length; index++) {
            bookingTimeWrapper.innerHTML += 
            `
            <div class="booking-calendar-time" id="time_${bookingTimes.workday[index]}">
                <p>${bookingTimes.workday[index]}</p>
            </div>
            `
        }
    }

    /*IDŐPONT KIVÁLASZTÁSA*/

    let bookingTimeDivs = document.querySelectorAll("#booking-calendar-time-wrapper .booking-calendar-time")


    for (const time of bookingTimeDivs) {
        time.addEventListener("click", ()=> {

            //a kiválasztott időpont id-ját (magát az időt) elmentjük egy változóba
            selectedTimeId = time.id

            for (const unactiveTime of bookingTimeDivs) {
                if(time === unactiveTime){continue}
                unactiveTime.classList.remove("booking-active-time")
            }

            if(time.classList.contains("booking-active-time")){
                selectedTimeId = null
            }
            time.classList.toggle("booking-active-time")

            console.log(selectedTimeId)
        })
    }
}



