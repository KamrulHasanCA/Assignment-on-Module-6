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

/* let numbers = [10, 20, 30, 40, 50]; 
console.log("Origianl Array: ", numbers);

let addTen = numbers.map(function (num) {
    return num + 10;
});

console.log("After map() add Ten with each number: ", addTen);

// filter() task

let greaterThanThirty = numbers.filter(function (num) {
    return num > 30;
});

console.log("Greater than 30: ", greaterThanThirty); */


// Task 3 — reduce(), find(), findIndex()

/* let marks = [40, 55, 70, 85, 30];
console.log("Origianl Array: ", marks);

//reduce() দিয়ে মোট marks বের করতে হবে

let totalMarks = marks.reduce(function (total, mark) {
    return total + mark;
}, 0);

console.log("Total Marks:" , totalMarks);

//find() দিয়ে প্রথম 70 বা তার বেশি mark খুঁজে বের করতে হবে

let firstBigMarks = marks.find(function (mark) {
    return mark >= 70;
});

console.log( "70 or more: ", firstBigMarks);


//findIndex() দিয়ে 85 এর index বের করতে হবে

let indexOf85 = marks.findIndex(function (mark) {
    return mark === 85;
});

console.log("Index of 85: ", indexOf85); */


// Task 4 — Object Methods

/* let students = {
    name: "Rahim",
    age: 22,
    city: "Chittagong"
};

 // Object.keys() দিয়ে keys দেখাও।
console.log("Object Keys: ",  Object.keys(students));

// Object.values() দিয়ে values দেখাও।
console.log("Object Values: ", Object.values(students));

// Object.entries() দিয়ে key ও value দেখাও।
Object.entries(students).forEach(function (entry) {
    console.log("Key : value - " + entry[0] + " : " + entry[1]);
});


// hasOwnProperty() দিয়ে name property আছে কিনা check করতে হবে
console.log("Has name? ", students.hasOwnProperty("name"));
 */


//Task 5 — Set

/* let numberSet = new Set([10, 20, 30]);

// add() দিয়ে 40 যোগ করতে হবে

numberSet.add(40); 
    console.log("After add  40: ", numberSet);

// delete() দিয়ে 20 remove করতে হবে
numberSet.delete(20);
console.log("after remove 20: ", numberSet);

// has() দিয়ে 30 আছে কিনা check করতে হবে
console.log("if has 30? ", numberSet.has(30));

// forEach() দিয়ে সব value print করতে হবে
console.log("all values using forEach: "); 
numberSet.forEach(function (value) {
    console.log(" value: ", value);
}); */

// Task 6 — Map

/* let student = new Map();

// set() দিয়ে name → Rahim
student.set("name" , "Rahim"); 

// set() দিয়ে age → 22
student.set("age" , 22);

// get() দিয়ে name বের করতে হবে
console.log("Name: ", student.get("name"));

// has() দিয়ে age আছে কিনা check করতে হবে
console.log("Has age? ", student.has("age"));

// size দিয়ে কয়টি data আছে দেখাও।
console.log("Total Data Size: ", student.size); */



// Task 7 — Spread & Rest

// spread:

/* let a = [1, 2, 3];
let b = [4, 5, 6];

// Spread operator ব্যবহার করে দুইটি Array একসাথে করতে হবে
let combined = [...a, ...b];
console.log("Array a and b: ", a, b);
console.log("Combined (spread): ", combined); */

// Rest

// একটি function তৈরি করো যেখানে যতগুলো number দেওয়া হবে সবগুলো যোগ করতে হবে

/* function sum(...numbers){
    let total = 0;
    for (let num of numbers) {
        total += num;
    }
    return total;
}

console.log("sum(10, 20, 30)= ", sum(10, 20, 30));
console.log("sum(5, 15, 25, 35, 45) =", sum(5, 15, 25, 35, 45)); */


// Task 8 — Class & Constructor


// Student নামে একটি Class তৈরি করতে হবে
/* class Student {
    constructor(name, age, course) {
        this.name = name;
        this.age = age;
        this.course = course;
    }
    showInfo() {
        console.log(
            "Name: " + this.name +
            ", Age: " + this.age +
            ", Course: " + this.course

        );
    }
}

// তারপর দুইজন student-এর object তৈরি করতে হবে

let student1 = new Student("Aizaad", 22, "Javascript");
let student2 = new Student("Noman", 25, "React");


student1.showInfo();
student2.showInfo(); */


// Task 9 — Inheritance & Overriding

  // Parent class
  class Person {
    constructor(name, age) {
      this.name = name;
      this.age = age;
    }
 
    introduce() {
      console.log("Hi, I am " + this.name + " and I am " + this.age + " years old.");
    }
  }
 
  // Child class — Person কে extends করা হলো
  class Student extends Person {
    constructor(name, age, course) {
      super(name, age); // parent class এর constructor call
      this.course = course;
    }
 
    // Method Overriding — একই নামের method, আলাদা output
    introduce() {
      console.log(
        "Hi, I am " + this.name + ", a student of " + this.course +
        ". I am " + this.age + " years old."
      );
    }
  }
 
  let person1 = new Person("Rahim", 40);
  let student1 = new Student("Karim", 23, "JavaScript");
 
  person1.introduce();   // Parent class এর method
  student1.introduce();  // Overridden method
 
 



