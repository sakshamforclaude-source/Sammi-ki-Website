var canvas = document.querySelector('canvas');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
var c = canvas.getContext('2d')
var mouse = {
    x: undefined,
    y: undefined,
}
window.addEventListener('mousemove', 
    function (event) {
        mouse.x = event.x
        mouse.y = event.y
    }
);

class Circle 
{ 
    constructor (x,y,radius,dx,dy){
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.dx = dx;
    this.dy = dy;
this.orignalradius = radius;
this.maxradius = 400;
}
draw() {
c.beginPath ();
c.arc(this.x,this.y,this.radius,0,Math.PI * 2 ,false);
c.stroke ();
}
update () {
this.x+= this.dx;
if (this.x + this.radius >= window.innerWidth ){
this.x = canvas.width - this.radius;
this.dx = -this.dx;}
//left wall
if (this.x- this.radius <= 0){
    this.x = this.radius
    this.dx = -this.dx
}
//upar celing 
this.y+=this.dy;
if (this.y + this.radius >= window.innerHeight ){
this.y= canvas.height - this.radius;
this.dy=-this.dy}
if ( this.y- this.radius <= 0){
    this.y = this.radius
    this.dy = -this.dy;
}
var distancex = mouse.x - this.x;
var distancey = mouse.y - this.y;
var maxradius = 40;
var distancemousefromcircle = Math.sqrt (((distancex)**2)+((distancey)**2))
if (distancemousefromcircle<= 500 && this.radius < this.maxradius ){
    this.radius ++ 
 }
else if (distancemousefromcircle> 50 && this.radius> this.orignalradius ){
    this.radius --   }
} }
var circles = [];
for (var i =0; i <= 500; i++) {
var x1= Math.random() * window.innerWidth
var y2 = Math.random()* window.innerHeight
var r1 = Math.random() * 35
var dx1 = (Math.random() -0.5) *45;
var dy2 = (Math.random() -0.5) *45;
circles.push (new Circle (x1, y2, r1,dx1 ,dy2));
}

function animate () {
requestAnimationFrame(animate)
c.clearRect(0, 0, canvas.width, canvas.height);
for (var i = 0; i < circles.length ; i++){
    circles[i].update()
circles[i].draw()} } 
animate()
