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
    
    
    for (let index = 1; index <= calendarMonths[currentMonth][1]; index++) {
        //milyen napra esik
        let d = new Date(`${YEAR}.${currentMonth}.${index}`)
        let dayName = dayNames[d.getDay()]
    
        //a korábbi napokat elhalványítjuk és ki is kapcsoljuk
        let className = ""
        if(index < currentDay){className = "pastDay"}
        if(d.getDay() === 0){className = "pastDay"}

        bookingCalendar.innerHTML += 
        `
        <div class="${className}" id="date_${YEAR}-${currentMonth}-${index}">
            <p>${index}</p>
            <p>${dayName}</p>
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
function daySelection(){
    let days = document.querySelectorAll("#booking-calendar div")
    
    for (const day of days) {
        day.addEventListener("click", ()=>{
            //leszedjük mindegyikről a kiválasztást jelző designt, hogy csak 1-et lehessen kiválasztani egyszerre
            for (const unactiveDay of days) {
                //abban az esetben ne legyen leszedve a design, ha a megnyomott nap és a kitörölendő megegyezik
                if(unactiveDay === day){continue}
                unactiveDay.classList.remove("booking-active-day")
            }
            //amelyik már elmúlt nap azt ne lehessen kiválasztani
            if(day.classList.contains("pastDay")){return}
            day.classList.toggle("booking-active-day")
        })
    }

}

/*NAPOK KIRAJZOLÁSA*/
function calendarRender(){
    for (let index = 1; index <= calendarMonths[month][1]; index++) {
        //milyen napra esik
        let d = new Date(`${YEAR}.${month}.${index}`)
        let dayName = dayNames[d.getDay()]

        let className = ""
        if(d.getDay() === 0){className = "pastDay"}

        bookingCalendar.innerHTML += 
        `
        <div id="date_${YEAR}-${month}-${index}" class="${className}">
            <p>${index}</p>
            <p>${dayName}</p>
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

    if(month === 12){
        calendarForwardBtn.disabled = true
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

    if(month === 1){
        calendarBackBtn.disabled = true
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



