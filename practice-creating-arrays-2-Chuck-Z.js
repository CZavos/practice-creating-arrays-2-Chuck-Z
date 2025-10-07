
let greetings = Array(7).fill("Hello");
console.log(greetings)
greetings = Array(7).fill("Hi", 2, 5);
console.log(greetings)

let numbers = Array(5);

for (let i = 0; i < numbers.length; i++) {
  numbers[i] = i * 10;
}

console.log("Numbers array:", numbers);
