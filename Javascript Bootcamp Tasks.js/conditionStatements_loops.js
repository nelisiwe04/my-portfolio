let tempeture = 22;

console.log('Temperature check')
if(tempeture < 0){
    console.log('It is freezing');
}
else if(tempeture >=0 && tempeture <= 15){
    console.log(' Its cold');

}
else if (tempeture >= 16 && tempeture <= 25){
    console.log('Its mild');
}
else{
    console.log('Its warm.');
}

//

console.log('Temperature Check(Switch)');
let tempRange;

if (tempRange <0 ) tempRange = 'Freezing';
else if (temperature >=0 && tempeture <= 15 ) tempRange = 'cold';
else if (temperature >= 16 && tempeture <= 25) tempeture = 'mild';
else tempRange = 'warm';

switch(tempRange){
    case "freezing":
    console.log('Its freezing');
        break;
    case "cold":
    console.log('Its cold');
    break;
    case "mild":
        console.log('its mild');
        break;
      case "warm":
        console.log('Its warm');
        break;  
}
// Disability Check

let nuumber = 12;

console.log('Check Disability');
if(number %2 === 0 && number %3 ===0){
    console.log('Divisible by both');
}
if(number %2 === 0 ){
    console.log('Divisible by 2');
}
if(number %3 ===0){
    console.log('Divisible by 3');
}
else {
    console.log('not divisible by 2 or 3');
}

console.log('Divisibility check(switch)');

let divisibility;

switch(divisibility){
    case "both":
        console.log('Divisible by both');
        break;
        case 2:
        console.log('Divisible by 2');
        break;
        case 3:
        console.log('Divisible by 3');
        break;
        case "neither":
        console.log('Not Divisible by 2 or 3');
        break;
}

// for loop

        console.log('For Loop: Number 1 to 10');
        for(let i = 1; 1<= 10; i++){
            console.log(i);
        }
        console.log('For Loop: Number 1 to 20');
        for(let i = 1; 1<= 20; i++){
            if(i %2 ===0){
              console.log(i);
        }
    }
    console.log('For Loop: Sum Number 1 to 100');
    let sumFor = 0;    
    for(let i = 1; 1<= 100; i++){
        sumFor += i;}
            console.log(sumFor);
        
            console.log('Print each element in array');
            const numbers = [1 ,2, 3, 4, 5];
            for(let i = 0; i < numbers.length; i++){
                console.log(numbers[i]);
            }

            console.log('Find Largest in array');
            const numbers = [3,7 ,2 , 5,10,6];
            let Largest = numbers2[0]
            for(let i = 0; i < numbers2.length; i++){
                if(numbers2[i] > Largest){
                Largest= numbers2[i];
            }
        }
        // While loop

        console.log('While Loop: Numbers 1 to 10');
          let w = 1;
while (w <= 10) {
    console.log(w);
    w++;
}

console.log(' While Loop: Even numbers between 1 and 20');
let w2 = 1;
while (w2 <= 20) {
    if (w2 % 2 === 0) {
        console.log(w2);
    }
    w2++;
}

console.log(' While Loop: Sum of numbers 1 to 100 ');
let sumWhile = 0;
let w3 = 1;
while (w3 <= 100) {
    sumWhile += w3;
    w3++;
}
console.log("Sum:", sumWhile);

console.log('While Loop: Multiples of 5 less than 50 ');
let w4 = 5;
while (w4 < 50) {
    if (w4 % 5 === 0) {
        console.log(w4);
    }
    w4++;
}

//Do While Loops

console.log('Do While Loop: Numbers 1 to 10');
let d = 1;
do {
    console.log(d);
    d++;
} while (d <= 10);

console.log('Do While Loop: Sum of numbers 1 to 100');
let sumDo = 0;
let d2 = 1;
do {
    sumDo += d2;
    d2++;
} while (d2 <= 100);
console.log("Sum:", sumDo);

console.log('\n--- Do While: Enter a number greater than 10 ');
let userNumber;
do {
    userNumber = Number(prompt("Enter a number greater than 10:"));
} while (userNumber <= 10);
console.log("You entered:", userNumber);

console.log('\nDo While: Guessing Game ');
const secretNumber = Math.floor(Math.random() * 10) + 1; // random number 1-10
let guess;
do {
    guess = Number(prompt("Guess a number between 1 and 10:"));
    if (guess < secretNumber) {
        console.log("Too low! Try again.");
    } else if (guess > secretNumber) {
        console.log("Too high! Try again.");
    } else {
        console.log("Correct! The number was", secretNumber);
    }
} while (guess !== secretNumber);
