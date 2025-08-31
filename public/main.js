function goToEvent(index){
  //go to url of event usind its id as parameter
  window.location.href = "./events/" + index; 
}

function goToLogin(){
  //go to url of login page
  window.location.href = "/login/"; 
}

function goToDashboard(){
  //go to url of dashboard page
  window.location.href = "/dashboard"; 
}

function changeCursor(){
  //go to url of login page
  var obj = document.getElemeentById("tabs"); 
  obj.style.cursor = "pointer";
}

function addEvent(){
  //go to url of add event
  window.location.href = "./events/add/"; 
}

function bookEvent(index){
  //go to book url to add a booking
  window.location.href = "./events/book/" + index; 
}

function unbookEvent(index){
  //go to book url to add a booking
  window.location.href = "./events/unbook/" + index; 
}

function goHome(){
  //go to home url
  window.location.href = "/home"; 
}

