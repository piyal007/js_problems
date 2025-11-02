// Reverse the elements
let numbers = [5, 10, 15, 20, 25];
let reversed = [];

for (let i = numbers.length - 1; i >= 0; i--) {
  reversed.push(numbers[i]);
}

console.log(reversed);

// Find the largest number
let nums = [10, 25, 3, 99, 42];
let max = nums[0];

for (let i = 1; i < nums.length; i++) {
  if (nums[i] > max) {
    max = nums[i];
  }
}
console.log(max);


// Remove duplicates
let arr = [1, 2, 2, 3, 4, 4, 5];
let unique = [];

for (let i = 0; i < arr.length; i++) {
  if (!unique.includes(arr[i])) unique.push(arr[i]);
}
console.log(unique);

// Print even numbers
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    console.log(numbers[i]);
  }
}


// Print even numbers
// let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 !== 0) {
    console.log(numbers[i]);
  }
}

// find min number
let arr = [5, 2, 8, 1];
let min = arr[0];
for (let i = 1; i < arr.length; i++) {
  if (arr[i] < min) min = arr[i];
}
console.log(min);

// Count even numbers
let arr = [1, 2, 3, 4, 5, 6];
let count = 0;
for (let i = 0; i < arr.length; i++) if (arr[i] % 2 === 0) count++;
console.log(count);

// Count array length
let arr = [1, 2, 3, 4];
let count = 0;
for (let i in arr) count++;
console.log(count);

// Check if number exists in array
let arr = [1, 2, 3, 4, 5];
let find = 3;
let found = false;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] === find) found = true;
}
console.log(found);


//Find index of a number
let arr = [10, 20, 30];
let target = 20;
let index = -1;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] === target) index = i;
}
console.log(index);

// Count vowels in string
let str = "javascript";
let count = 0;
for (let i = 0; i < str.length; i++) {
  if ("aeiou".includes(str[i])) count++;
}
console.log(count);

//Count characters in a string
let str = "hello world";
let count = 0;

for (let i = 0; i < str.length; i++) {
  if (str[i] !== " ") count++;
}
console.log(count);


// Count words in a sentence
let text = "JavaScript is fun to learn";
let words = 0;

for (let i = 0; i < text.length; i++) {
  if (text[i] === " ") words++;
}
console.log(words + 1);

//Reverse a string
let str = "hello";
let rev = "";

for (let i = str.length - 1; i >= 0; i--) {
  rev += str[i];
}
console.log(rev);


//Count vowels in a string
let str = "programming";
let vowels = 0;

for (let i = 0; i < str.length; i++) {
  if ("aeiou".includes(str[i])) vowels++;
}
console.log(vowels);


//Check if string contains a word
let text = "I love coding in JavaScript";
let word = "coding";
let found = text.includes(word);
console.log(found);


//Find number of spaces
let sentence = "Learn JavaScript every day";
let spaces = 0;

for (let i = 0; i < sentence.length; i++) {
  if (sentence[i] === " ") spaces++;
}
console.log(spaces);


//Count uppercase letters
let str = "HeLLo WorLD";
let count = 0;

for (let i = 0; i < str.length; i++) {
  if (str[i] >= "A" && str[i] <= "Z") count++;
}
console.log(count);

