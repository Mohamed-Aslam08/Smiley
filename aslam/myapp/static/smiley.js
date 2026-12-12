var c = document.getElementById("smile");
var ctx = c.getContext("2d");
ctx.beginPath();
ctx.arc(430,250,196,0,2 * Math.PI);
ctx.fillStyle = "lime";
ctx.fill();
ctx.strokeStyle = "blue";
ctx.stroke();

ctx.beginPath();
ctx.arc(360,210,45,0,2 * Math.PI);
ctx.fillStyle = "yellow";
 ctx.fill();
ctx.strokeStyle = "black";
ctx.stroke();

ctx.beginPath();
ctx.arc(500, 205, 45,0,2 * Math.PI);
ctx.fillStyle = "yellow";
ctx.fill();
ctx.strokeStyle = "black";
ctx.stroke();

 ctx.beginPath();
ctx.arc(360,210,45,0,Math.PI);
ctx.fillStyle = "black";
ctx.fill();

ctx.beginPath();
  ctx.arc(500,205, 45, 0,Math.PI);
ctx.fillStyle = "black";
ctx.fill();

ctx.beginPath();
ctx.moveTo(322, 313);
ctx.lineTo(540, 313);
ctx.arc(431,313,109,0, Math.PI);
ctx.lineTo(322, 313);
 ctx.fillStyle = "red";
ctx.fill();
ctx.strokeStyle = "green";
ctx.stroke();
ctx.font = "30px bold";
ctx.fillStyle = "black";
ctx.fillText("Mohamed Aslam N 26007392",200,400);