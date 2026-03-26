let fruits = ["apple", "banana", "cherry"]; 
let newLength = fruits.push("orange");
let newLength2 =fruits.shift();
let newLength3 = fruits.unshift("grape");
console.log(fruits)

let colors = ["red", "blue", "green", "blue", "yellow"];
let searchValue = "blue";

console.log(colors.includes("blue"), colors.indexOf("blue"), colors.lastIndexOf("blue"));

let teamA = ["Alice", "Bob"]; 
let teamB = ["Charlie", "Diana"]; 
let allTeams = teamA.concat(teamB);
allTeams.push("Eve");
console.log(allTeams);

let numbers = [10, 20, 30, 40, 50];
let middleNumbers = numbers.slice(1, 3);
numbers.splice(3, 4, 60, 70)
console.log(middleNumbers);
console.log(numbers);

let scores = [85, 70, 95, 60, 75]; 
scores.sort();
scores.reverse();
console.log(scores);