// if , else if, else example starts here
// let marks = prompt('Enter you number to see your Grade');

// if (marks >= 80 && marks <= 100) {
//     document.write("Congratulations !  You have got A+ Grade");
// }
// else if (marks >= 70 && marks <= 79) {
//     document.write("You have got A Grade")
// }
// else if (marks >= 60 && marks <= 69) {
//     document.write("You have got A- Grade")
// }
// else if (marks >= 50 && marks <= 59) {
//     document.write("You have got B Grade")
// }
// else if (marks >= 40 && marks <= 49) {
//     document.write("You have got C Grade")
// }
// else {
//     document.write("You are Fail")
// }
// if , else if, else example ends here

// odd and even number calculator starts here
// let num = prompt("Enter a number to Know EVEN or ODD")
// if (num % 2 == 0) {
//     document.write(`${num} is an even number`)
// }
// else {
//     document.write(`${num} is an odd number`)
// }
// odd and even number calculator ends here

// another js practice starts here
// let x = 100;
// let y = 250;
// let z = 10000;
// if (x > y && x > z) {
//     document.write(`X is the greatest number`)
// }
// else if (y > x && y > z) {
//     document.write(`Y is the greatest number`)
// }
// else {
//     document.write(`Z is the Greatest number`)
//  }
// another js practice ends here

// make result with function starts here
function genarateResult(marks) {
    if (marks >= 80 && marks <= 100) {
        console.log(`You have got an A+ Grade`)
    }
    else if (marks >= 70 && marks <= 79) {
        console.log(`You have got an A Grade`)
    }
    else if (marks >= 60 && marks <= 69) {
        console.log(`You have got an A- Grade`)
    }
    else if (marks >= 50 && marks <= 59) {
        console.log(`You have got an B Grade`)
    }
    else if (marks >= 40 && marks <= 49) {
        console.log(`You have got an C Grade`)
    }
    else if (marks >= 33 && marks <= 39) {
        console.log(`You have got an D Grade`)
    }
    else { 
        console.log(`Unfortunately You are fail`)
    }
}
genarateResult(80);
let onButton = document.querySelector(".onbtn")
let light = document.querySelector(".light")
function lightOn() {
    light.src = "./img/lighton.webp"
}
    onButton.addEventListener("click", lightOn)
let offButton = document.querySelector(".offbtn")
function lightOff() { 
    light.src = "./img/lightoff.webp"
}
offButton.addEventListener("click", lightOff)
 
function brokenLight() {
    light.src = "./img/brokenlight.webp"
}
 light.addEventListener('dblclick', brokenLight)
// make result with function ends here