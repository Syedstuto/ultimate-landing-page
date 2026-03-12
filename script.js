// FAQ Accordion

let acc = document.getElementsByClassName("accordion")

for(let i=0;i<acc.length;i++){

acc[i].addEventListener("click",function(){

this.classList.toggle("active")

let panel = this.nextElementSibling

if(panel.style.display==="block"){
panel.style.display="none"
}
else{
panel.style.display="block"
}

})

}


// Testimonial Slider

let reviews = [
"Amazing streaming platform!",
"Very good user interface",
"Best website for watching movies"
]

let index = 0

setInterval(function(){

document.getElementById("review").innerText = reviews[index]

index++

if(index === reviews.length){
index = 0
}

},3000)