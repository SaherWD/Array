// 1️⃣ Create an array of 3 student names and add one more
let students = ["Ali", "Sara", "Ahmed"];
students.push("Zoya");
console.log("1️⃣ Students:", students);

// 2️⃣ Remove the last item from fruits array
let fruits = ["Apple", "Banana", "Mango"];
fruits.pop();
console.log("2️⃣ Fruits after pop:", fruits);

// 3️⃣ Add "Monday" to beginning of days array
let days = ["Tuesday", "Wednesday"];
days.unshift("Monday");
console.log("3️⃣ Days:", days);

// 4️⃣ Remove first item from colors array
let colors = ["Red", "Blue", "Green"];
colors.shift();
console.log("4️⃣ Colors after shift:", colors);

// 5️⃣ Use splice to insert "Math" and "Science" at index 2
let subjects = ["English", "History", "Geography"];
subjects.splice(2, 0, "Math", "Science");
console.log("5️⃣ Subjects:", subjects);

// 6️⃣ Use splice to remove 2 elements from cities array starting index 1
let cities = ["Karachi", "Lahore", "Islamabad", "Peshawar"];
cities.splice(1, 2);
console.log("6️⃣ Cities after removal:", cities);

// 7️⃣ Use slice to get first 3 items from countries array
let countries = ["Pakistan", "India", "USA", "UK", "Canada"];
let firstThree = countries.slice(0, 3);
console.log("7️⃣ First 3 countries:", firstThree);

// 8️⃣ Convert string to array using split
let str = "apple,banana,mango";
let fruitsArray = str.split(",");
console.log("8️⃣ Fruits array:", fruitsArray);

// 9️⃣ Join array of characters into a string
let chars = ["J", "S"];
let joinedChars = chars.join("");
console.log("9️⃣ Joined chars:", joinedChars);

// 🔟 Combine two arrays using concat
let arr1 = ["pen","pencil"];
let arr2 = ["eraser","sharpener"];
let combined = arr1.concat(arr2);
console.log("🔟 Combined array:", combined);

// 1️⃣1️⃣ Sort numbers as strings
let numbers = [10, 5, 2, 8];
numbers.sort();
console.log("1️⃣1️⃣ Numbers sorted as strings:", numbers);

// 1️⃣2️⃣ Sort names alphabetically
let names = ["Sara", "Ali", "Zoya", "Ahmed"];
names.sort();
console.log("1️⃣2️⃣ Names sorted:", names);

// 1️⃣3️⃣ Reverse numbers
let nums = [1, 2, 3, 4, 5];
nums.reverse();
console.log("1️⃣3️⃣ Reversed numbers:", nums);

// 1️⃣4️⃣ Find index of "Blue" in colors array
let colorArr = ["Red", "Blue", "Green"];
let blueIndex = colorArr.indexOf("Blue");
console.log("1️⃣4️⃣ Index of Blue:", blueIndex);

// 1️⃣5️⃣ Add 3 new items to empty array using push
let arr = [];
arr.push("Item1", "Item2", "Item3");
console.log("1️⃣5️⃣ Array after push:", arr);

// 1️⃣6️⃣ Remove middle item from array of 5 numbers
let fiveNums = [10, 20, 30, 40, 50];
fiveNums.splice(2, 1); // removes 3rd element (index 2)
console.log("1️⃣6️⃣ After removing middle:", fiveNums);

// 1️⃣7️⃣ Convert string to array
let techStr = "HTML CSS JavaScript";
let techArray = techStr.split(" ");
console.log("1️⃣7️⃣ Tech array:", techArray);

// 1️⃣8️⃣ Reverse ['a','b','c'] and join with "-"
let letters = ['a','b','c'];
let reversedJoined = letters.reverse().join("-");
console.log("1️⃣8️⃣ Reversed & joined:", reversedJoined);

// 1️⃣9️⃣ Check if "Karachi" exists and show index
let cityList = ["Lahore", "Karachi", "Islamabad"];
let karachiIndex = cityList.indexOf("Karachi");
console.log("1️⃣9️⃣ Karachi index:", karachiIndex);

// 2️⃣0️⃣ Concatenate even & odd arrays and reverse
let even = [2,4,6];
let odd = [1,3,5];
let combinedNumbers = even.concat(odd).reverse();
console.log("2️⃣0️⃣ Combined & reversed:", combinedNumbers);
