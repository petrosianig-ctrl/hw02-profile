// profile.js - My personal profile card

const firstName = "Giorgi";
const city = "Batumi";
const profession = "Front-end Developer";

let age = 30;
let sessionsDone = 1;
let isStudent = true;

// Update completed sessions
sessionsDone = sessionsDone + 1;

// Print profile card
console.log("========================");
console.log(`Name: ${firstName}`);
console.log(`Age: ${age}`);
console.log(`City: ${city}`);
console.log(`Profession: ${profession}`);
console.log(`Student: ${isStudent}`);
console.log(`Completed sessions: ${sessionsDone}`);
console.log("========================");

// Check data types
console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent);