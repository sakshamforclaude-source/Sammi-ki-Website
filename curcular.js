var canvas = document.querySelector('canvas');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
var c = canvas.getContext('2d')
var R =  window.innerHeight * 0.12;
const gif = document.getElementById('gifplustext')
const button = document.getElementById('constantstar')
var counter = 0;
var expanding = false;
button.addEventListener("click", dosomethingpeeas)
function dosomethingpeeas(){
    counter += 1;
    if (counter >= 5 ){
gif.hidden = false;
    }
    if (counter>= 10){
        gif.hidden = true;
    }
}
//STAR RENDERINGGGGGGGGGG LETS GOOOOOOOO
class starboy 
{
    constructor(x, y, height, width,B,radions) {
this.R =  window.innerHeight * 0.12;
        this.x = x;
        this.y = y;
        this.height = height;
        this.width = width;
        this.distancefromcircle = Math.sqrt ( (((x-(window.innerWidth/2))**2)) + ((y-(window.innerHeight/2))**2))
        this.z=  this.distancefromcircle/(Math.sqrt ( ((window.innerHeight/2)**2) + ((window.innerWidth/2)**2)) )
        this.radions = radions
        this.b = B
        
        if (this.distancefromcircle >= 4*this.R){
        this.re = 255
        this.gr = 255
        this.bl = 255
        this.bright = this.z 
        this.color = `rgba(${this.re},${this.gr},${this.bl},${this.bright})`;}
        
        if (this.distancefromcircle < 4 * this.R){
        this.re =0
        this.gr = 0
        this.bl = 0
        this.bright =  0
        this.color = `rgba(${this.re},${this.gr},${this.bl},${this.bright})`;}
    }
    draw (){
        c.beginPath()
        c.rect(this.x, this.y, this.width, this.height)
        c.fillStyle = this.color;
        c.fill();
    }
    twinkies (){
        this.bright = this.z * ((Math.sin (this.b*this.radions)+1)/2)
        this.radions += 0.1;
        if (this.distancefromcircle > 4 * this.R )
        {
            this.color = `rgba(${this.re},${this.gr},${this.bl},${this.bright})`;}
        }
    }
var starboi = [];
    for (var i = 1; i <= 5000; i++) {

    var x1 = Math.random() * window.innerWidth
    var y1 = Math.random() * window.innerHeight
    var h1 = Math.random() * 3;
    var w2 = Math.random() * 3;
    var rr= Math.random();
    var b = Math.random ();
    starboi.push(new starboy(x1, y1, h1, w2,b,rr));}
//constanttt starr

// gradeint 2 ( atmoshpere wlaa)
var x = canvas.width / 2;  
var y = canvas.height / 2; // PLEASEEEE JUST WORK
var innerradiusofthegradient2 = 0
var outerradiusofthegradient2 = 4 * R
var gradient = c.createRadialGradient(x, y, innerradiusofthegradient2, x, y, outerradiusofthegradient2);
gradient.addColorStop(0, "rgba(100, 50, 35, 0.60)");
gradient.addColorStop(0.35,"rgba(90, 40, 30, 0.70)");
gradient.addColorStop(0.7,"rgba(60, 20, 15, 0.20)")
gradient.addColorStop(1, "transparent");

class bigahhcircleinthecentre
{
    constructor(){
        this.x = window.innerWidth/2;
        this.y = window.innerHeight/2;
        this.radius = window.innerHeight * 0.12;
    }
    draw (){
        c.beginPath();
        c.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        c.fillStyle = "black";
        c.fill();
        
    }

}

class rectangle {
    constructor(x, y, height, width, radions, oradius) {
        this.R =  window.innerHeight * 0.12;
        this.x = x;
        this.y = y;
        this.height = height;
        this.width = width;
        this.radions = radions;
        this.oradius = oradius;
        this.angularvelocity = 2.4 * Math.pow(40 / (this.oradius + 40), 1.5);
        this.z= (oradius-1.01*this.R )/((1.39*this.R) - (1.01*this.R))
        this.m = 2*(this.z -0.5);
        this.j = this.z *2
        if (this.z<=0.5){
this.re =((this.j)*255)+(1-this.j)*(255);
        this.gr = ((this.j)*255)+(1-this.j)*(255)
        this.bl = ((this.j)*0)+(1-this.j)*(255)
        this.color = `rgba(${this.re},${this.gr},${this.bl},${0+1})`;}
        else {
        this.re =(((this.m ))*255)+(1-this.m)*(255);
        this.gr = ((this.m)*0)+(1-this.m)*(255)
        this.bl = ((this.m)*0)+(1-this.m)*(0)
        this.color = `rgba(${this.re},${this.gr},${this.bl},${0+1})`;}
        }
    draw() {
        c.beginPath()
        c.rect(this.x, this.y, this.width, this.height)
        c.fillStyle = this.color;
        c.fill();


        
    }
    update() {
        this.x = window.innerWidth / 2 + this.oradius  * Math.cos(this.radions)
        this.y = window.innerHeight / 2 + this.oradius * Math.sin(this.radions)
        this.radions = this.radions + this.angularvelocity / 60;
        if (expanding) {
            this.oradius *= 1.02;
        }
    }
}// BC TEREKO KYA JITNE MARJI FOR LOOPS CRU MAI KUTTE
var rect = [];
    for (var i = 1; i <= 1500; i++) {
    var r = Math.random() * Math.PI * 2;
    var x1 = window.innerWidth / 2 + 20 * Math.cos(r)
    var y1 = window.innerHeight / 2 + 20 * Math.sin(r)
    var h1 = Math.random() * 3;
    var w2 = Math.random() * 3;
    var or =((( Math.random())) * ((1.39* R) - (1.01*R))) + (1.01 * R)
    rect.push(new rectangle(x1, y1, h1, w2, r, or, a1));
}

//finshhhhhhhhhhhhhhhhhhhhhhhhhhh
//empty spacee
class eclipse //IDC ABOUT THE SPELLING HATE THIS ANYWAY
{
    constructor(x, y, height, width, radions, oradius) {
        this.R =  window.innerHeight * 0.12;
        this.x = x;
        this.y = y;
        this.height = height;
        this.width = width;
        this.radions = radions;
        this.oradius = oradius;
        this.angularvelocity = 2.4 * Math.pow(40 / (this.oradius + 40), 1.5);
        this.z= (oradius-1.2*this.R )/((4.74*this.R) - (1.2*this.R))
        this.m = 2*(this.z -0.5);
        this.j = this.z *2
        if (this.z<=0.5){
this.re =((this.j)*255)+(1-this.j)*(255);
        this.gr = ((this.j)*255)+(1-this.j)*(255)
        this.bl = ((this.j)*0)+(1-this.j)*(255)
        this.color = `rgba(${this.re},${this.gr},${this.bl},${0+1})`;}
        else {
        this.re =(((this.m ))*255)+(1-this.m)*(255);
        this.gr = ((this.m)*0)+(1-this.m)*(255)
        this.bl = ((this.m)*0)+(1-this.m)*(0)
        this.color = `rgba(${this.re},${this.gr},${this.bl},${0+1})`;}
        }
        
        draw() {
            
                var distance = Math.sqrt(this.x ** 2 + this.y ** 2);
    
if (this.y < 0 )
         {
                c.fillStyle = this.color;
                c.fillRect(this.x, this.y, this.width, this.height);
        }
    if (this.y > 0 &&  distance >1.39 * R )
         {
                c.fillStyle = this.color;
                c.fillRect(this.x, this.y, this.width, this.height);
        }
    
}
update() {

    this.x = this.oradius * Math.cos(this.radions);
    this.y = 0.2 * this.oradius *  Math.sin(this.radions);
    this.radions = this.radions + this.angularvelocity / 60;
    if (expanding) {
        this.oradius *= 1.02;

}
}}
var elipsse = [];
for (var i = 1; i <= 1650; i++) {
    var r = Math.random() * Math.PI * 2;
    var x1 =  r * Math.cos(r);
    var y1 = (0.2 * r) * Math.sin(r);
    var h1 = ((Math.random())* 2) +1 ;
    var w2 = ((Math.random())* 2) +1;
    var or = ((( Math.random())) * ((4.74* R) - (1.2*R))) + (1.2 * R);
    var a1 = 2.4 * Math.pow(40 / or, 1.5);
    elipsse.push(new eclipse(x1, y1, h1, w2, r, or));
    //2
    
}
var bigahhcircle = new bigahhcircleinthecentre();
    function animate() {
        requestAnimationFrame(animate)
        c.clearRect(0, 0, canvas.width, canvas.height);
        
       c.fillStyle = gradient;
       c.fillRect(0, 0, canvas.width, canvas.height)
       bigahhcircle.draw();
       for (var i = 0; i < starboi.length; i++) {
            starboi[i].draw()
            starboi[i].twinkies()
        }
        for (var i = 0; i < rect.length; i++) {
            rect[i].update()
            rect[i].draw()
        }
        c.save();
        c.translate(canvas.width / 2, canvas.height / 2);
            c.rotate (Math.PI/8)
        for (var i = 0; i < elipsse.length; i++) {
            elipsse[i].update();
            elipsse[i].draw();
        }
        c.restore();
        if (expanding) {
    if (bigahhcircle.radius < 20 * R) {
        bigahhcircle.radius *= 1.02;
    }
    else{
            window.location.href = "Page2.html";

    }
    bigahhcircle.draw();
    console.log(bigahhcircle.radius);
}

    }
animate();

const button1 = document.getElementById('Clickhere');

console.log(button1);

if (button1 !== null) {
    button1.addEventListener("click", BOOOM);
}

function BOOOM() {
    expanding = true;
    
    button1.style.display = "none";
    document.getElementById("websitetitle").style.display = "none";
    button.style.display = "none";
    gif.style.display = "none";
}
