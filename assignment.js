/* ============================================================
   Assignment on Module 6 — JavaScript
   Author: (তোমার নাম এখানে লিখো)
   Run: node assignment.js
   Note: প্রতিটি Task আলাদা block { } এর ভিতরে রাখা হয়েছে,
         যাতে একই নামের variable (numbers, student) বার বার
         ব্যবহার করলেও conflict না হয়।
   ============================================================ */

/* let fruits = ["Apple", "Mango", "Banana"];
console.log("Original Array:", fruits);

fruits.push("Orange"); // adding Orange at the end
console.log("After push Orange:", fruits);


fruits.pop(); // removed last item.
console.log(fruits);

fruits.forEach(element => {   //showing as list by using element.
    console.log(element);
}); */



/* ------------------------------------------------------------
   Task 2 — map() & filter()
------------------------------------------------------------ */

// map() task

let numbers = [10, 20, 30, 40, 50]; 
console.log("Origianl Array: ", numbers);

let addTen = numbers.map(function (num) {
    return num + 10;
});

console.log("After map() add Ten with each number: ", addTen);

// filter() task

let greaterThanThirty = numbers.filter(function (num) {
    return num > 30;
});

console.log("Greater than 30: ", greaterThanThirty);




