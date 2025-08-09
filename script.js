
//add-popup popup-overlay popup-box

var popupoverlay = document.querySelector(".popup-overlay")
var popupbox = document.querySelector(".popup-box")
var addpopup = document.getElementById("add-popup")

addpopup.addEventListener("click",function(){
    
    popupoverlay.style.display="block"
    popupbox.style.display="block"
})

//selecting close-button

var closebutton = document.getElementById("close-button")

closebutton.addEventListener("click",function(event){
    event.preventDefault()

    popupoverlay.style.display="none"
    popupbox.style.display="none"
})

// select container,add-button,add-book-popup,add-authour-popup,add-description-popup

var container = document.querySelector(".container")
var addbookpopup = document.getElementById("add-book-popup")
var addauthourpopup = document.getElementById("add-authour-popup")
var adddescriptionpopup = document.getElementById("add-description-popup")
var addbutton = document.getElementById("add-button")

addbutton.addEventListener("click",function(event){
    event.preventDefault()

    var div = document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML = `<h2>${addbookpopup.value}</h2>
            <h5>${addauthourpopup.value}</h5>
            <p>${adddescriptionpopup.value}</p>
            <button onclick="deleteElement(event)">DELETE</button>`
    container.append(div)

    popupoverlay.style.display="none"
    popupbox.style.display="none"
})

function deleteElement(event){

    event.target.parentElement.remove()
}

