const terminal = document.getElementById('terminal');
terminal.textContent = "";
var message1 = "Hiii you crossed the event horizon!!!\nprettyy cool right??\nIf you're here, you're probably really cool\nBecause...YEA YOU'RE HERE, COOL PEOPLE KI JAGAH\nSo, yea ikik you're amazed by my website till now ALL THAT BLAH BLAH BLAH \nSo, Enter yo mail and yo pass bish, to go further into the website\nJldi likh LOHRE !!!!!";
var i = 0;
function typer() {
    terminal.textContent += message1[i];
    i++;
    if (i >=message1.length) {
        i = 0;
        clearInterval(typerInterval);
}}
var typerInterval = setInterval(typer,200) ;