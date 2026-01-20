var randomNumber1 = Math.floor(Math.random()*6) + 1;
var randomNumber2 = Math.floor(Math.random()*6) + 1;
console.log(randomNumber1);
console.log(randomNumber2);
document.querySelector(".dice .img1").setAttribute("src",`./images/dice${randomNumber1}.png`);
document.querySelector(".dice .img2").setAttribute("src",`./images/dice${randomNumber2}.png`);
 

