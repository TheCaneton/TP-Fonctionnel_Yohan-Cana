//tsc ./tp-fonctionnel.ts
//node ./tp-fonctionnel.js
//node ./tp-fonctionnel.ts

//Partie 1 — Fonctions pures et effets de bord

let counter = 0;

// Fonction pure
function add(a: number, b: number): number {
  return a + b;
}

// Fonction impure
function increment(): number {
  counter++;
  return counter;
}

console.log(add(2, 3)); // 5
console.log(add(2, 3)); // 5

console.log(increment()); // 1
console.log(increment()); // 2


//Réponses aux questions:

//add est prévisible car son résultat dépend uniquement de ses paramètres et elle ne modifie rien en dehors.
//increment n’est pas prévisible car elle dépend et modifie un état global (counter).

//Partie 2 — Immutabilité

const student = { name: "Léo", grade: 14 };

function updateGrade(
  student: { name: string; grade: number },
  newGrade: number
) {
  return { ...student, grade: newGrade };
}

const updatedStudent = updateGrade(student, 18);

console.log(student);        // { name: 'Léo', grade: 14 }
console.log(updatedStudent); // { name: 'Léo', grade: 18 }


//Partie 3 — Fonctions d’ordre supérieur

function applyNTimes(
  f: (x: number) => number,
  n: number,
  x: number
): number {
  let result = x;
  for (let i = 0; i < n; i++) {
    result = f(result);
  }
  return result;
}

const double = (x: number) => x * 2;

console.log(applyNTimes(double, 3, 1)); // 8

//Partie 4 — map, filter, reduce

const numbers = [1, 2, 3, 4, 5, 6];

//Exercice 4.1 — Filtrer et transformer

const result = numbers
  .filter(n => n % 2 === 0)
  .map(n => n * 2)
  .reduce((acc, n) => acc + n, 0);

console.log(result); // 24

//Exercice 4.2 — somme moyenne et produit

function sum(arr: number[]): number {
  return arr.reduce((acc, n) => acc + n, 0);
}

function average(arr: number[]): number {
  return arr.length === 0 ? 0 : sum(arr) / arr.length;
}

function product(arr: number[]): number {
  return arr.reduce((acc, n) => acc * n, 1);
}

console.log(sum(numbers));     // 21
console.log(average(numbers)); // 3.5
console.log(product(numbers)); // 720

//Partie 5 — Autres fonctions de liste

const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 15 },
  { name: "Charlie", age: 30 },
  { name: "Diana", age: 17 },
];

//Exercice 5.1 — find

const firstAdult = users.find(u => u.age >= 18);
console.log(firstAdult);

//Exercice 5.2 — some / every

const hasMinor = users.some(u => u.age < 18);
const allAbove10 = users.every(u => u.age > 10);

console.log(hasMinor);   // true
console.log(allAbove10); // true

//Exercice 5.3 — includes

const names = users.map(u => u.name);

console.log(names.includes("Alice")); // true
console.log(names.includes("Eve"));   // false

//Exercice 5.4 — flatMap

const usersWithHobbies = [
  { name: "Alice", hobbies: ["climbing", "yoga"] },
  { name: "Bob", hobbies: ["gaming"] },
  { name: "Charlie", hobbies: ["reading", "hiking"] },
];

const allHobbies = usersWithHobbies.flatMap(u => u.hobbies);

console.log(allHobbies);

//Exercice 5.5 — sort et slice

const youngestUsers = [...users]
  .sort((a, b) => a.age - b.age)
  .slice(0, 2);

console.log(youngestUsers);

//Partie bonus — Cas concret

type User = { name: string; age: number; country: string };

const data: User[] = [
  { name: "Alice", age: 25, country: "France" },
  { name: "Bob", age: 15, country: "France" },
  { name: "Charlie", age: 30, country: "Spain" },
  { name: "Diana", age: 22, country: "France" },
];

const frenchAdults = data
  .filter(u => u.age >= 18 && u.country === "France")
  .sort((a, b) => b.age - a.age);

const namesFrenchAdults = frenchAdults.map(u => u.name);

const averageAge =
  frenchAdults.reduce((acc, u) => acc + u.age, 0) /
  frenchAdults.length;

console.log(namesFrenchAdults); // ['Alice', 'Diana']
console.log(averageAge);        // 23.5