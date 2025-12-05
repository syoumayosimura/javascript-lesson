//基礎Question 1
let nickname = "ヨッシー";
let age = 24;
console.log("私のニックネームは" + nickname + "です。年齢は" + age + "歳です。");

//基礎Question 2
let languages = ["JavaScript", "PHP", "Ruby", "Python", "Go"];
console.log(`私の好きな言語は${languages[0]}です。次は${languages[3]}を勉強してみたいです。`);

//基礎Question 3
let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card'
};
console.log("変数userの年齢は" + user.age + "歳です。");

//基礎Question 4
let playerList = [
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
  },
];
console.log("おすすめのゲームは" + playerList[1].favorites[1] + "です。");

//基礎Question 5
console.log("playerListのageの平均は" + ((playerList[0].age + playerList[1].age + playerList[2].age) / playerList.length) + "歳です。");

//基礎Question 6
function sayHello() {
  console.log("Hello");
}
sayHello();
let sayWorld = function() {
  console.log("World");
}
sayWorld();

//基礎Question 7
user.birthday = '2000-09-27';
user.sayHello = function() {
  console.log("Hello!");
}
console.log("userオブジェクトの誕生日は" + user.birthday + "です。");
user.sayHello();

//基礎Question 8
let calc = {};
calc.add = function(x, y) {
  return x + y;
}
calc.subtract = function(x, y) {
  return x - y;
}
calc.multiply = function(x, y) {
  return x * y;
}
calc.divide = function(x, y) {
  return x / y;
}
console.log("2 + 5 = " + calc.add(2, 5));
console.log("15 - 5 = " + calc.subtract(15, 5));
console.log("7 * 7 = " + calc.multiply(7, 7));
console.log("20 / 4 = " + calc.divide(20, 4));

//基礎Question 9
function remainder(x, y) {
  return x % y;
}
console.log("5を3で割った余りは" + remainder(5, 3) + "です。");

//基礎Question 10
/*function foo() {
  let x = 1;
}
console.log(x);*/
//変数xがconsole.logで実行されない理由は、変数xが関数fooの中で宣言されていて、スコープの範囲が関数の中のみになっているからです。
// そのためconsole.logからは未定義の変数として見られてエラーを出します。

//応用Question 1
let randamNum = Math.floor(Math.random() * 10) + 1;
console.log("1から10までのランダムな整数を出力します。今回は" + randamNum + "です。");

//応用Question 2-1
function HelloWorld() {
  console.log("Hello World!");
}
setTimeout(HelloWorld, 3000);

//応用Question 2-2
function printName(firstName, formatter) {
  console.log(formatter(firstName));
}
const addIntro = (name) => '私の名前は' + name + 'です。';
printName('吉村', addIntro);

//応用Question 3
let num = Math.floor(Math.random() * 3) - 1;
if (num > 0) {
  console.log("num is greater than 0");
} else if (num < 0) {
  console.log("num is less than 0");
} else {
  console.log("num is 0");
}

//応用Question 4
let numbers = [];
for (let i = 0; i < 100; i++) {
  numbers.push(i);
}
console.log(numbers);

//応用Question 5
let mixed = [4, '2', 5, '8', '9', 0, 1];
for (let i = 0; i < mixed.length; i++) {
  if (typeof mixed[i] === 'number' && mixed[i] % 2 === 0) {
    console.log("even");
  } else if (typeof mixed[i] === 'number' && mixed[i] % 2 !== 0) {
    console.log("odd");
  } else {
    console.log("not number");
  }
}