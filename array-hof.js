const arr = [6, 5, -2, 4, 8];
function isEven(item) {
    return item % 2 === 0;
}

const isPositive = element => element > 0;

// filter - מערך חדש של כל האיברים שמתאימים לתנאי
console.log(arr.filter(isEven)); // [6, -2, 4, 8]
console.log(arr.filter(x => x > 10)); // []
console.log(arr.filter(item => item > 10)); // []
console.log(arr.filter(item => item < 0)); // [-2]

// map (ממירה כל איבר במערך לאיבר אחר)
const names = ['aaaa', 'bbb', 'abc', 'uuuuuuuu*'];
console.log(names.map(st => st.length)); // [4, 3, 3, 7]
console.log(names.map(st => st[0])); // ['a', 'b', 'a', 'u']
console.log(names.map(st => st.at(-1))); // ['a', 'b', 'c', '*']

// המערך המקורי לא משתנה
console.log(names.length); // 4


// every - האם כל האיברים מקיימים תנאי מסוים
// (x) => x !== 10, // (x) => x < 0 // item => item % 2 !== 0
/*
const nArr = []
for (let i = 0; i < array.length; i++) {
    if (func(array[i])) 
        //return false;
        nArr.push(array[i])
}
return true;
*/


// every - האם כל האיברים מקיימים תנאי מסוים

console.log(arr.every(isEven)); // false, האם כולם זוגיים
console.log(arr.every(isPositive)); // false, האם כולם חיוביים
console.log(arr.every(element => element > 0)); // false, האם כולם חיוביים
console.log(arr.every(el => el >= -9 && el <= 9)); // true, האם כולם חד-ספרתיים 


// some - האם לפחות אחד מקיים את התנאי
console.log(arr.some(isEven)); // true, האם מישהו זוגי
console.log(arr.some(isPositive)); // true, האם מישהו חיובי
console.log(arr.some(n => n % 10 === 5)); // true, האם לפחות איבר אחד ספרת האחדות שלו חמש
