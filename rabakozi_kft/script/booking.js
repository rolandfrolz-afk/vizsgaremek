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

/*TÚL SOK KARAKTER A COMMENT MEZŐBEN*/ 
let bookingComment = document.querySelector("#form-comment")
let bookingCommentErrorOutput = document.querySelector("#form-comment-error")

bookingComment.addEventListener("input", ()=>{
    let comment = bookingComment.value
    if(comment.length >= 150){bookingCommentErrorOutput.textContent = "Max. 150 karakter!";}
    else{bookingCommentErrorOutput.textContent = ""}

   
})

