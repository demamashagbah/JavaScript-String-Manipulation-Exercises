
// LEVEL 1 — ARRAY MANIPULATION


// Task 1: First and Last elements
const firstAndLast = (arr) => [arr[0], arr[arr.length - 1]];

// Task 2: Remove middle element
const removeMiddle = (arr) => {
    let copy = [...arr];
    let mid = Math.floor(copy.length / 2);
    copy.splice(mid, 1);
    return copy;
};

// Task 3: Swap first and last
const swapFirstLast = (arr) => {
    if (arr.length < 2) return arr;
    let copy = [...arr];
    let first = copy[0];
    copy[0] = copy[copy.length - 1];
    copy[copy.length - 1] = first;
    return copy;
};

// Task 4: Insert at middle
const insertAtMiddle = (arr, value) => {
    let copy = [...arr];
    let mid = Math.floor(copy.length / 2);
    copy.splice(mid, 0, value);
    return copy;
};

// Task 5: Duplicate array content
const duplicateArray = (arr) => arr.concat(arr);



 // LEVEL 2 — FILTERING & SEARCHING


// Task 6: Remove duplicates
const removeDuplicates = (arr) => {
    let unique = [];
    for (let num of arr) {
        if (!unique.includes(num)) unique.push(num);
    }
    return unique;
};

// Task 7: Find second largest
const findSecondLargest = (arr) => {
    let sorted = [...new Set(arr)].sort((a, b) => b - a);
    return sorted[1];
};

// Task 8: Find second smallest
const findSecondSmallest = (arr) => {
    let sorted = [...new Set(arr)].sort((a, b) => a - b);
    return sorted[1];
};

// Task 9: Remove greater than value
const removeGreaterThan = (arr, value) => arr.filter(num => num <= value);

// Task 10: Remove less than value (Returns >= value)
const removeLessThan = (arr, value) => arr.filter(num => num >= value);



 //LEVEL 3 — ADVANCED ARRAY LOGIC
 

// Task 11: Count occurrences
const countOccurrences = (arr, value) => arr.filter(num => num === value).length;

// Task 12: Array intersection
const arrayIntersection = (arr1, arr2) => arr1.filter(item => arr2.includes(item));

// Task 13: Array difference
const arrayDifference = (arr1, arr2) => arr1.filter(item => !arr2.includes(item));

// Task 14: Unique merge
const uniqueMerge = (arr1, arr2) => {
    let merged = arr1.concat(arr2);
    return removeDuplicates(merged); // Using our Task 6 function
};

// Task 15: Remove negative numbers
const removeNegativeNumbers = (arr) => arr.filter(num => num >= 0);



 // LEVEL 4 — STRING & ARRAY COMBINED


// Task 16: Words longer than length
const wordsLongerThan = (arr, length) => arr.filter(word => word.length > length);

// Task 17: Count words containing letter
const countLetterInWords = (arr, letter) => arr.filter(word => word.includes(letter)).length;

// Task 18: Remove short words
const removeShortWords = (arr, length) => arr.filter(word => word.length >= length);

// Task 19: Find longest word
const findLongestWord = (arr) => {
    let sorted = [...arr].sort((a, b) => b.length - a.length);
    return sorted[0];
};

// Task 20: Find shortest word
const findShortestWord = (arr) => {
    let sorted = [...arr].sort((a, b) => a.length - b.length);
    return sorted[0];
};



 //LEVEL 5 — COMPLEX CHALLENGES

// Task 21: Sort by length
const sortByLength = (arr) => [...arr].sort((a, b) => a.length - b.length);

// Task 22: Remove every second element
const removeEverySecond = (arr) => arr.filter((_, index) => index % 2 === 0);

// Task 23: Sum even numbers
const sumEvenNumbers = (arr) => arr.filter(num => num % 2 === 0).reduce((a, b) => a + b, 0);

// Task 24: Sum numbers at odd indexes
const sumOddIndex = (arr) => arr.filter((_, index) => index % 2 !== 0).reduce((a, b) => a + b, 0);

// Task 25: Reverse without .reverse()
const reverseWithoutReverse = (arr) => {
    let reversed = [];
    for (let item of arr) {
        reversed.unshift(item);
    }
    return reversed;
};



 //LEVEL 6 — HARD CHALLENGES
 

// Task 26: Find missing number
const findMissingNumber = (arr) => {
    let sorted = [...arr].sort((a, b) => a - b);
    for (let i = 0; i < sorted.length; i++) {
        if (sorted[i] !== i + 1) return i + 1;
    }
};

// Task 27: Pair sum
const pairSum = (arr, target) => {
    for (let num of arr) {
        let diff = target - num;
        if (arr.includes(diff) && diff !== num) return [num, diff];
    }
    return null;
};

// Task 28: Rotate array
const rotateArray = (arr, steps) => {
    let n = steps % arr.length;
    let end = arr.slice(-n);
    let start = arr.slice(0, arr.length - n);
    return end.concat(start);
};

// Task 29: Chunk array
const chunkArray = (arr, size) => {
    let chunks = [];
    for (let i = 0; i < arr.length; i += size) {
        chunks.push(arr.slice(i, i + size));
    }
    return chunks;
};

// Task 30: Group by length
const groupByLength = (arr) => {
    let groups = {};
    for (let word of arr) {
        let len = word.length;
        if (!groups[len]) groups[len] = [];
        groups[len].push(word);
    }
    return groups;
};

