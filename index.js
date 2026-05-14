let homePoint = document.getElementById("home-point")
let guestPoint = document.getElementById("guest-point")
let homeNum = 0
let guestNum = 0

function homeAddOne() {
  homeNum = homeNum + 1
  homePoint.textContent = homeNum
  highlightLeader()
}

function homeAddTwo() {
  homeNum = homeNum + 2
  homePoint.textContent = homeNum
  highlightLeader()
}

function homeAddThree() {
  homeNum = homeNum + 3
  homePoint.textContent = homeNum
  highlightLeader()
}

function guestAddOne() {
  guestNum = guestNum + 1
  guestPoint.textContent = guestNum
  highlightLeader()
}

function guestAddTwo() {
  guestNum = guestNum + 2
  guestPoint.textContent = guestNum
  highlightLeader()
}

function guestAddThree() {
  guestNum = guestNum + 3
  guestPoint.textContent = guestNum
  highlightLeader()
}

function newGame() {
  homeNum = 0
  guestNum = 0
  homePoint.textContent = 0
  guestPoint.textContent = 0
  highlightLeader()
}

function highlightLeader() {
  if (homeNum > guestNum) {
    homePoint.classList.add("leader")
    guestPoint.classList.remove("leader")
  } else if (guestNum > homeNum) {
    guestPoint.classList.add("leader")
    homePoint.classList.remove("leader")
  } else {
    homePoint.classList.remove("leader")
    guestPoint.classList.remove("leader")
  }
}
