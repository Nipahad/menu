let navBtn = document.querySelector('nav button')
let sidebar = document.querySelector('.sidebar')
let cancelBtn = document.querySelector('.sidebarCnt button')

function openSidebar(){
  sidebar.classList.add('active')
}

navBtn.addEventListener('click',openSidebar)

function closeSidebar(){
  sidebar.classList.remove('active')
}

cancelBtn.addEventListener('click',closeSidebar)
sidebar.addEventListener('click',closeSidebar)


//-------------ligt start-----------------//

let on = document.querySelector('.on')
let bulb = document.querySelector('.bulb')

function turnOnLight(){
    bulb.src="https://www.w3schools.com/js/pic_bulbon.gif"
}  

on.addEventListener('click',turnOnLight)

let off =document.querySelector('.off')

function turnOffLight(){
   bulb.src="https://www.w3schools.com/js/pic_bulboff.gif"
}

off.addEventListener('click',turnOffLight )

bulb.addEventListener('dblclick',turnOffLight)

//-------------light end-----------------//




//-------------password------------------//
let passwordBtn = document.querySelector('.passwordWrapper button')
let passwordInput = document.querySelector('.passwordWrapper input')
 
 function passwordShowAndHide(){
 if (passwordInput.type == 'password') {
    passwordInput.type = 'text'
    passwordBtn.innerHTML = `<i class="bi bi-eye"></i>`
  } else{
    passwordInput.type = 'password'
    passwordBtn.innerHTML = `<i class="bi bi-eye-slash"></i>`
  }
  
 }

passwordBtn.addEventListener('click',passwordShowAndHide)

//----------------password end---------------//


//-------------cursor-----------------//

let cursor = document.querySelector('.cursor')
let cursorSm = document.querySelector('.cursorSm')

function moveCursor(event){
  let top = event.clientY
  let left = event.clientX

  cursor.style.top = top + 'px';
  cursor.style.left = left + 'px';
  cursorSm.style.top = top + 'px';
  cursorSm.style.left = left + 'px';
}

window.addEventListener('mousemove', moveCursor)








//-------------cursor end-----------------//