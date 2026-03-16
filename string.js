// Task 1

let part1= "Hello";
let part2= "world";
let text = part1.contact(" ",part2);

//Task 2 

let text1 = "JavaScript";
let length = text1.length;
console.log(length);

//TASK 3 

let text2 = "Programming";
let char = text2.at(0);
console.log(char)

//Task 4

let text3 = "coding is fun";
let part = text3.slice(0,6);
console.log(part)

//Task 5 

let text4 = "cat";
let new_text = text4.replace("a", "e");
console.log(new_text)

//Task 6

let text5 = "javascript";
let text_upper = text5.toUpperCase();
console.log(text_upper)

//Task 7

let text6 = "apple,banana,orange";
let arr = text6.split(",");
console.log(arr)

//Task 8 

let arr_text = ["hello", "world"] ;
let text7 = arr_text.join(" ");
console.log(text7)

//Task 9

let text8 = " hello world ";
let new_text1= text8.trim();
console.log(new_text1)

//Task 10

let isExist = text8.includes("world");
console.log(isExist)

//Task 11 

let word ="hello"
let reverse = "";
for (let i = word.length -1 ; i >= 0 ; i--){
    reverse += word[i];
}
console.log(reverse);

//Task 12

let word2 ="elephant"
let count = 0;
for (let i = word2.length -1 ; i >= 0 ; i--){
    if(word2.charAt(i) == "e"){
        count++;
    }
}
console.log(count);

//Task 13 

let word3 ="racecar"
let reverse2 = "";
let isPalindrome;
for (let i = word3.length -1 ; i >= 0 ; i--){
   reverse2 += word3[i];
}
if (word3 == reverse2){
    isPalindrome = true ;
}
console.log(isPalindrome);

// Task 14

let t = "hello world";
let indicator = t.indexOf(" "); 

let firstPart = t.charAt(0).toUpperCase() + t.substring(1, indicator);
let secondPart = t.charAt(indicator + 1).toUpperCase() + t.substring(indicator + 2);

let upper_text = firstPart + " " + secondPart;

console.log(upper_text); 

//Task 15 

let num = 1234.5678;
let new_num = num.toFixed(2);
console.log(new_num)

//Task 16

let text9 = "There are 3 apples and 2 oranges";
let firstMatch = text9.match(/\d+/g);
console.log(firstMatch)

//Task 17

let email = "example@email.com";
let hasAt = email.includes("@");
let hasDot = email.lastIndexOf(".") > email.indexOf("@");

let isValid = hasAt && hasDot;
console.log(isValid); 


//Task 18 

let text10 = "This is a bad word";
let new_text3= text10.replace("bad","good");
console.log(new_text3)


//Task 19

let chars = "aabbc";
let result3 = chars.split("").filter((char, index, array) => {
    return array.indexOf(char) === index;
}).join("");

console.log(result3);


// Task 20 

let word5 = "hello";
let sorted = word5.split("").sort().join("");
console.log(sorted); 

//Task 21

let w1 = "listen", w2 = "silent";
let isAnagram = w1.split("").sort().join("") === w2.split("").sort().join("");
console.log(isAnagram); 

//Task 22 

let input = "The quick brown fox";
let reversed = input.split(" ").reverse().join(" ");
console.log(reversed); 

//Task 23

let sentence = "Web development is fascinating";
let longest = sentence.split(" ").reduce((a, b) => a.length > b.length ? a : b);
console.log(longest); // 

//Task 24

let str = "A man, a plan, a canal, Panama!";
let clean = str.toLowerCase().replace(/[^a-z0-0]/g, "");
let isPalindrome2 = clean === clean.split("").reverse().join("");
console.log(isPalindrome2); 


//Task 25 

let str2 = "mississippi";
let freq = {};
for (let char of str2) {
    freq[char] = (freq[char] || 0) + 1;
}
console.log(freq); 

//Task 26 

let input4 = "Hello World";
let map = { a: 1, e: 2, i: 3, o: 4, u: 5 };
let result = input4.replace(/[aeiou]/gi, v => map[v.toLowerCase()]);
console.log(result); 


//Task 27 

console.log("JavaScript is fun".startsWith("Java")); 

//Task 28

console.log("image.png".endsWith("png")); 

//Task 29 

console.log("ha".repeat(3));

//Task 30 

console.log("Hello World".indexOf("o")); 