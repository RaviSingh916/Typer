import { ChallengeType } from '../components/ChallengeSelector';

export interface Challenge {
  type: ChallengeType;
  code: string;
  description: string;
}

export const challenges: Record<ChallengeType, Challenge[]> = {
  simple: [
    {
      type: 'simple',
      description: 'Simple function to add two numbers',
      code: `function add(a, b) {
  return a + b;
}

const result = add(5, 3);
console.log(result);`
    },
    {
      type: 'simple',
      description: 'Array mapping example',
      code: `const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
console.log(doubled);`
    },
    {
      type: 'simple',
      description: 'Simple object destructuring',
      code: `const user = {
  name: 'Alice',
  age: 30,
  email: 'alice@example.com'
};

const { name, age } = user;
console.log(name, age);`
    }
  ],
  complex: [
    {
      type: 'complex',
      description: 'Async function with error handling',
      code: `async function fetchUserData(userId) {
  try {
    const response = await fetch(\`/api/users/\${userId}\`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to fetch user:', error);
    throw error;
  }
}

fetchUserData(123).then(user => console.log(user));`
    },
    {
      type: 'complex',
      description: 'Class with inheritance',
      code: `class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    console.log(\`\${this.name} makes a sound\`);
  }
}

class Dog extends Animal {
  speak() {
    console.log(\`\${this.name} barks\`);
  }
}

const dog = new Dog('Rex');
dog.speak();`
    },
    {
      type: 'complex',
      description: 'Advanced array operations',
      code: `const users = [
  { name: 'Alice', age: 30, active: true },
  { name: 'Bob', age: 25, active: false },
  { name: 'Charlie', age: 35, active: true }
];

const activeUsers = users
  .filter(user => user.active)
  .map(user => user.name)
  .sort();

console.log(activeUsers);`
    }
  ],
  broken: [
    {
      type: 'broken',
      description: 'Fix the missing semicolon and typo',
      code: `function greet(name) {
  consol.log('Hello, ' + name)
}

greet('World');`
    },
    {
      type: 'broken',
      description: 'Fix the syntax error in the arrow function',
      code: `const multiply = (a, b) =>
  return a * b;
};

console.log(multiply(4, 5));`
    },
    {
      type: 'broken',
      description: 'Fix the object property access',
      code: `const person = {
  firstName: 'John',
  lastName: 'Doe'
};

console.log(person[fullName]);`
    }
  ]
};

export const getRandomChallenge = (type: ChallengeType): Challenge => {
  const typeChallenges = challenges[type];
  return typeChallenges[Math.floor(Math.random() * typeChallenges.length)];
};
