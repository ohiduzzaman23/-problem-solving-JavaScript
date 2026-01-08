// Problem 1: Reverse a String
function reverseString(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}
console.log(reverseString("hello"));

// Problem 2: Count Vowels
function countVowels(str) {
  let count = 0;
  let vowels = "aeiou";

  for (let vel of str.toLowerCase()) {
    if (vowels.includes(vel)) {
      count++;
    }
  }
  return count;
}
console.log(countVowels("programming"));

// Problem 3: Palindrome Check
function palindrome(str) {
  let reversed = str.split("").reverse().join("");
  return str === reversed;
}
console.log(palindrome("madam"));
console.log(palindrome("hello"));

// Problem 4: Find Maximum Number
function findMax(arr) {
  let max = arr[0];

  for (let num of arr) {
    if (num > max) {
      max = num;
    }
  }
  return max;
}
console.log(findMax([5, 1, 9, 3]));

// Problem 5: Remove Duplicates
function removeDuplicates(arr) {
  let unique = [];

  for (let num of arr) {
    if (!unique.includes(num)) {
      unique.push(num);
    }
  }
  return unique;
}
console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));

// Problem 6: Sum of Array
function sumArray(arr) {
  let sum = 0;

  for (let num of arr) {
    sum += num;
  }
  return sum;
}
console.log(sumArray([1, 2, 3, 4]));

// Problem 7: Find Even Numbers
function findEvenNumber(arr) {
  let evens = [];

  for (let num of arr) {
    if (num % 2 === 0) {
      evens.push(num);
    }
  }
  return evens;
}
console.log(findEvenNumber([1, 2, 3, 4, 5, 6]));

// Problem 8: Capitalize Words
function capitalizeWords(str) {
  let words = str.split(" ");
  let result = [];

  for (let word of words) {
    result.push(word[0].toUpperCase() + word.slice(1));
  }
  return result.join(" ");
}
console.log(capitalizeWords("hello world"));

// Problem 9: Factorial
function factorial(num) {
  let result = 1;

  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
}
console.log(factorial(5));

// Problem 10: PingPong
function PingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}
PingPong();
