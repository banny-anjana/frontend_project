function updateClock(){
  let now = new Date();
  let time = now.toLocaleTimeString();

  document.getElementById("clock").innerHTML = time;
}

setInterval(updateClock,1000);