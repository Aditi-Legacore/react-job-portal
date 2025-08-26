// What an array is — a structure that holds a list of variables.

Array.isArray([1, 2, 3]); // true
Array.isArray("hello"); // false
console.log(Array.from("hello")); // ['h', 'e', 'l', 'l', 'o']
// console.log(Array.of("hello")); // ['hello']

var arr = [1, 2];
arr.push(3); // Add to end
console.log("push:", arr); // [1, 2, 3]

arr.pop(); // Remove from end
console.log("pop:", arr); // [1, 2]

arr.unshift(0); // Add to start
console.log("unshift:", arr); // [0, 1, 2]

arr.shift(); // Remove from start
console.log("shift:", arr); // [1, 2]

// splice(start, deleteCount, items) → Add/remove at specific index.
var arr = [1, 2, 3, 4];
arr.splice(1, 3, 'x', 'y'); // [1, 'x', 'y']
console.log("splice: ", arr);

// slice(start, end) → Copy part of array, start -> include, end -> exclude.
var arr = [1, 2, 3, 4]; arr.slice(1, 3); // [2,3]

// includes(item) → Check if exists.
console.log(arr.includes(2)) // true

// indexOf(item) → First index of element.
console.log([1, 2, 3, 2].indexOf(2)) // 1

// lastIndexOf(item) → Last index of element.
console.log([1, 2, 3, 2].lastIndexOf(2)) // 3

// find(callback) → First element that matches condition.
console.log([20, 50, 70].find((x) => { return x >= 50 })); // 50

// findIndex(callback) → Index of first match.
console.log([20, 50, 70].findIndex((x) => { return x >= 50 })); // 1

// forEach(callback) → Runs function for each element.
var forEachArr = [];
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].forEach((x) => {
    let y = x * 5;
    forEachArr.push(y);
});
console.log(forEachArr);

// map(callback) → Creates new array with transformed values.
var mapArr = [1, 2, 3].map(x => x * 2);
console.log(mapArr);

// filter(callback) → Keeps only matching elements.
var filterArr = [1, 2, 3, 4].filter(x => x % 2 === 0);
console.log(filterArr); // [2, 4]

// reduce(callback, initial) → Reduces to single value. initial -> value from array.
var reduceArr = [5, 10, 15, 20, 25, 30].reduce((acc, x) => {
    console.log(acc, x, acc + x);
    return acc + x;
}, 0);
console.log("reduceArr", reduceArr);

// reduceRight(callback, initial) → Like reduce, but from right.
let x = 'javascript'
console.log(Array.from(x)) // Array.from -> Converts iterable/string/set into an array
console.log(Array.from(x).reduceRight((a, b) => a + b));

// every(callback) → True if all match condition.
console.log([1, 2, 3, 0, 4].every(x => x > 0)); // flase
console.log([1, 2, 3, 4].every(x => x > 0)); // true

// some(callback) → True if at least one matches.
console.log([1, 2, 3, 0, 4].some(x => x > 0)); // true

// sort(compareFn) → Sorts array (mutates -> changes the original array).
// Use toSorted() if you want a safe copy instead.
console.log([3, 1, 2].sort()); // [1, 2, 3]
console.log([3, 1, 2].sort((a, b) => a - b)); // [1, 2, 3]

// reverse() → Reverses order (mutates).
console.log([1, 2, 3].reverse());

// toSorted(compareFn) → New sorted array (does NOT mutate).
console.log(['a', 'z', 'm', 'b', 'c', 'n', 'j', 'm'].toSorted()); // ['a', 'b', 'c', 'j', 'm', 'm', 'n', 'z']

// toReversed() → New reversed array.
console.log((['a', 'z', 'm', 'b', 'c', 'n', 'j', 'm'].sort()).toReversed()); // ['m', 'n', 'c', 'b', 'm', 'z', 'j', 'a']

// concat(arr2) → Join arrays.
console.log([1, 2].concat([3, 4])); // [1, 2, 3, 4]
console.log([1, 2].concat(['a', 'cat', 'b', 'dog', 3, 4])); // 

// flat(depth) → Flatten nested arrays. eg. flat() == flat(1), flat(2), ... , flat(Infinity)
console.log([1, [2, [3]]].flat(1)); // [1, 2, [3]]

// flatMap(callback) → Map + flat in one step. flatMap() does not accept a depth argument.
// Why do we use flatMap()? -> Because it’s map + flat(1) in one step — often cleaner and faster than chaining.
console.log([1, [2, 3], [4, [5, 6]], 7].flatMap(x => x).flat(1)); // [1, 2, 3, 4, 5, 6, 7]

// join(separator) → Convert to string.
console.log([1, 2, 3].join('-')); // "1-2-3"

// toString() → Convert to string.
console.log([1, 2, 3].toString()); // "1,2,3"

// toLocaleString(region optional) → It’s a method available on numbers, dates, and arrays that converts them into a locale-aware string (formatted according to a specific language/region).
console.log([12345.67].toLocaleString("en-IN"));

// with(index, value) → Copy array but replace one element (supports negative index).
console.log([1, 2, 3].with(1, 9)); // [1, 9, 3]

// at(index) → Get item (supports negative index).
console.log([10, 20, 30].at(-2)); // 

// 
const birds = ["Parrot", "Falcon", "Owl"];

for (const bird of birds) {
  console.log(bird);
}


















// --------------------------------------------------------------------------------------------------------
let arrayLike = { 0: 'x', 1: 'y', length: 2 };
console.log("Array.from:", Array.from(arrayLike));
try {
    console.log("Spread     :", { ...arrayLike });
    console.log("Spread     :", [...arrayLike]); // does not support array like object
} catch (e) {
    console.log("Spread     : ERROR →", e.message);
}












