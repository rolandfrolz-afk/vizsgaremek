/*CHECKBOX DESIGN*/ 

let serviceCheckboxes = document.querySelectorAll("#form-services-wrapper div input")
let serviceDiv = document.querySelectorAll("#form-services-wrapper div")

for (const checkbox of serviceCheckboxes) {
    checkbox.addEventListener("click",()=>{
        
        checkbox.checked = !checkbox.checked
        div.classList.toggle("active-service-div", checkbox.checked)
    })
}

for (const div of serviceDiv) {

    div.addEventListener("click",()=>{
        let checkbox = div.querySelector("input")
        
        checkbox.checked = !checkbox.checked
        div.classList.toggle("active-service-div", checkbox.checked)
    })
}


