let nickname = "ヨッシー";
let age = 24;
console.log("私のニックネームは" + nickname + "です。年齢は" + age + "歳です。");

let languages = ["JavaScript", "PHP", "Ruby", "Python", "Go"];

console.log(`私の好きな言語は${languages[0]}です。次は${languages[3]}を勉強してみたいです。`);

let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card'
};

console.log("変数userの年齢は" + user.age + "歳です。");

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

console.log("playerListのageの平均は" + ((playerList[0].age + playerList[1].age + playerList[2].age) / playerList.length) + "歳です。");

function sayHello() {
  console.log("Hello");
}

sayHello();

let sayWorld = function() {
  console.log("World");
}

sayWorld();

user.birthday = '2000-09-27';
user.sayHello = function() {
  console.log("Hello!");
}

console.log("userオブジェクトの誕生日は" + user.birthday + "です。");
user.sayHello();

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