let div=document.querySelector("div");
let day1=document.getElementById("day");
let hour=document.getElementById("hours");
let min=document.getElementById("minutes");
let sec=document.getElementById("seconds");
 setInterval(() => {
  let days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
let date=new Date();
let hours=date.getHours();
let minutes=date.getMinutes();
let seconds=date.getSeconds();
let day=days[date.getDay()];
day1.innerHTML=`<td id="day">${day} <span>:</span></td>`;
hour.innerHTML=`<td id="hours">${hours} <span>:</span></td>`;
min.innerHTML=`<td id="minutes">${minutes} <span>:</span></td>`;
sec.innerHTML=`<td id="seconds">${seconds}</td>`;
 },1000);
 