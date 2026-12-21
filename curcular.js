var canvas = document.querySelector('canvas');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
var c = canvas.getContext('2d')
class rectangle {
    constructor(x, y, height, width, radions, color, oradius, angularvelocity) {
        this.x = x;
        this.y = y;
        this.height = height;
        this.width = width;
        this.radions = radions;
        this.color = color;
        this.oradius = oradius;
        this.angularvelocity = 2.4 * Math.pow(40 / (this.oradius + 40), 1.5);
    }
    draw() {
        c.beginPath()
        c.rect(this.x, this.y, this.width, this.height)
        c.stroke()
        c.fillStyle = this.color;
        c.fill();
    }
    update() {
        this.x = window.innerWidth / 2 + ((this.oradius + 20) + 20) * Math.cos(this.radions)
        this.y = window.innerHeight / 2 + ((this.oradius + 20) + 20) * Math.sin(this.radions)
        this.radions = this.radions + this.angularvelocity / 60;
    }
}// BC TEREKO KYA JITNE MARJI FOR LOOPS CRU MAI KUTTE
// white
var rect = [];
for (var i = 1; i <= 30; i++) {
    var r = Math.random() * Math.PI * 2;
    var x1 = window.innerWidth / 2 + 20 * Math.cos(r)
    var y1 = window.innerHeight / 2 + 20 * Math.sin(r)
    var h1 = 6;
    var w2 = 7;
    var c1 = '#FFFFFF'
    var or = Math.random() * 5 + Math.random() * 5 + 0;
    var a1 = 2.4 * Math.pow(40 / (or + 40), 1.5);
    rect.push(new rectangle(x1, y1, h1, w2, r, c1, or, a1));
}
//2

for (var i = 1; i <= 50; i++) {
    var r = Math.random() * Math.PI * 2;
    var x1 = window.innerWidth / 2 + 20 * Math.cos(r)
    var y1 = window.innerHeight / 2 + 20 * Math.sin(r)
    var h1 = 6;
    var w2 = 7;
    var c1 = '#FFF8dc'
    var or = Math.random() * 5 + 5;
    var a1 = 2.4 * Math.pow(40 / or, 1.5);
    rect.push(new rectangle(x1, y1, h1, w2, r, c1, or, a1));
}
//3

for (var i = 1; i <= 70; i++) {
    var r = Math.random() * Math.PI * 2;
    var x1 = window.innerWidth / 2 + 20 * Math.cos(r)
    var y1 = window.innerHeight / 2 + 20 * Math.sin(r)
    var h1 = 6;
    var w2 = 7;
    var c1 = '#FFEDB0'
    var or = Math.random() * 5 + 15;
    var a1 = 2.4 * Math.pow(40 / or, 1.5);
    rect.push(new rectangle(x1, y1, h1, w2, r, c1, or, a1));
}
//4

for (var i = 1; i <= 90; i++) {
    var r = Math.random() * Math.PI * 2;
    var x1 = window.innerWidth / 2 + 20 * Math.cos(r)
    var y1 = window.innerHeight / 2 + 20 * Math.sin(r)
    var h1 = 6;
    var w2 = 7;
    var c1 = '#FFDF80'
    var or = Math.random() * 5 + 20;
    var a1 = 2.4 * Math.pow(40 / or, 1.5);
    rect.push(new rectangle(x1, y1, h1, w2, r, c1, or, a1));
}
//5

for (var i = 1; i <= 110; i++) {
    var r = Math.random() * Math.PI * 2;
    var x1 = window.innerWidth / 2 + 20 * Math.cos(r)
    var y1 = window.innerHeight / 2 + 20 * Math.sin(r)
    var h1 = 6;
    var w2 = 7;
    var c1 = '#FFD052'
    var or = Math.random() * 5 + 25;
    var a1 = 2.4 * Math.pow(40 / or, 1.5);
    rect.push(new rectangle(x1, y1, h1, w2, r, c1, or, a1));
}
//6

for (var i = 1; i <= 130; i++) {
    var r = Math.random() * Math.PI * 2;
    var x1 = window.innerWidth / 2 + 20 * Math.cos(r)
    var y1 = window.innerHeight / 2 + 20 * Math.sin(r)
    var h1 = 6;
    var w2 = 7;
    var c1 = '#FFB938'
    var or = Math.random() * 5 + 30;
    var a1 = 2.4 * Math.pow(40 / or, 1.5);
    rect.push(new rectangle(x1, y1, h1, w2, r, c1, or, a1));
}
//7

for (var i = 1; i <= 150; i++) {
    var r = Math.random() * Math.PI * 2;
    var x1 = window.innerWidth / 2 + 20 * Math.cos(r)
    var y1 = window.innerHeight / 2 + 20 * Math.sin(r)
    var h1 = 6;
    var w2 = 7;
    var c1 = '#FFA026'
    var or = Math.random() * 5 + 35;
    var a1 = 2.4 * Math.pow(40 / or, 1.5);
    rect.push(new rectangle(x1, y1, h1, w2, r, c1, or, a1));
}
//8

for (var i = 1; i <= 160; i++) {
    var r = Math.random() * Math.PI * 2;
    var x1 = window.innerWidth / 2 + 20 * Math.cos(r)
    var y1 = window.innerHeight / 2 + 20 * Math.sin(r)
    var h1 = 6;
    var w2 = 7;
    var c1 = '#F98219'
    var or = Math.random() * 5 + 40;
    var a1 = 2.4 * Math.pow(40 / or, 1.5);
    rect.push(new rectangle(x1, y1, h1, w2, r, c1, or, a1));
}
//9

for (var i = 1; i < 900; i++) {
    var r = Math.random() * Math.PI * 2;
    var x1 = window.innerWidth / 2 + 20 * Math.cos(r)
    var y1 = window.innerHeight / 2 + 20 * Math.sin(r)
    var h1 = 6;
    var w2 = 7;
    var c1 = '#E66813'
    var or = Math.random() * 5 + 45;
    var a1 = 2.4 * Math.pow(40 / or, 1.5);
    rect.push(new rectangle(x1, y1, h1, w2, r, c1, or, a1));
}

//10

for (var i = 1; i <= 600; i++) {
    var r = Math.random() * Math.PI * 2;
    var x1 = window.innerWidth / 2 + 20 * Math.cos(r)
    var y1 = window.innerHeight / 2 + 20 * Math.sin(r)
    var h1 = 6;
    var w2 = 7;
    var c1 = '#C64B0C'
    var or = Math.random() * 5 + 50;
    var a1 = 2.4 * Math.pow(40 / or, 1.5);
    rect.push(new rectangle(x1, y1, h1, w2, r, c1, or, a1));
}
//finshhhhhhhhhhhhhhhhhhhhhhhhhhh
//empty spacee
class eclipse //IDC ABOUT THE SPELLING HATE THIS ANYWAY
{
    constructor(x, y, height, width, radions, color, oradius, angularvelocity) {
        this.x = x;
        this.y = y;
        this.height = height;
        this.width = width;
        this.radions = radions;
        this.color = color;
        this.oradius = oradius;
        this.angularvelocity = 2.4 * Math.pow(40 / (this.oradius + 40), 1.5);
    }
        draw() {
            
                c.fillStyle = this.color;
                c.fillRect(this.x, this.y, this.width, this.height);
            
        }

update() {

    this.x = 180 * Math.cos(this.radions);
    this.y =  40 *  Math.sin(this.radions);
    this.radions = this.radions + this.angularvelocity / 60;

}
}
var elipsse = [];
for (var i = 1; i <= 150; i++) {
    var r = Math.random() * Math.PI * 2;
    var x1 = 180 * Math.cos(r);
    var y1 = 40 * Math.sin(r);
    var h1 = 6;
    var w2 = 7;
    var c1 = '#FFA026'
    var or = Math.random() * 5 + 35;
    var a1 = 2.4 * Math.pow(40 / or, 1.5);
    elipsse.push(new eclipse(x1, y1, h1, w2, r, c1, or, a1));
}

    function animate() {
        requestAnimationFrame(animate)
        c.clearRect(0, 0, canvas.width, canvas.height);
        for (var i = 0; i < rect.length; i++) {
            rect[i].update()
            rect[i].draw()
        }
        c.save();
        c.translate(canvas.width / 2, canvas.height / 2);
        c.rotate(-Math.PI / 8);
        for (var i = 0; i < elipsse.length; i++) {
            elipsse[i].update();
            elipsse[i].draw();
        }
        c.restore();

    }
animate();