# TypeScript Crash Course
  
- [TypeScript Crash Course](#typescript-crash-course)
  - [What is TypeScript?](#what-is-typescript)
  - [Goal of the Type System](#goal-of-the-type-system)
  - [TypeScript Workflow](#typescript-workflow)
  - [Environment Setup](#environment-setup)
  - [Quick Note](#quick-note)
  - [First Application](#first-application)

## What is TypeScript?

1. TypeScript = JavaScript + Type System

## Goal of the Type System

1. Helps us catch errors during development
2. Uses 'type annotations' to analyze our code
    1. Type Annotations are used by the 'Type Script Compiler' to check for type errors
3. Only active during development
    1. When we run this code inside the browser, the entire type annotatins are removed
    2. The Typescript code gets compiled down to JavaScript.
    3. The browser executes JavaScript.
4. Doesn't provide any performance optimization
    1. Other languages does code optimizations based on the types
    2. But TypeScript doesn't do any type opitmizations

## TypeScript Workflow

1. We write TypeScript code (JavaScript with type annotations)
2. We give it to the Typescript compiler
3. It returns Plain old JavaScript
4. Browser executes plain JavaScript, has no idea someone wrote TypeScript code
5. `www.typescriptlang.org/play` is an in-browser TypeScript Compiler.
6. TypeScript is like a friend sitting behind us while we are coding, helping us catch errors.

## Environment Setup

1. To install the TypeScript compiler.
2. Execute `pnpm install -g typescript ts-node`
3. `ts-node` is a command line execution tool that helps us compile TypeScript code to JavaScript.
4. To check if the TypeScript Compiler has been install run `tsc --help`
5. We should also install VSCode.
6. Optionally, we can set the
    1. Quote Preferences to Single Quote
    2. Tab Size to 2 spaces.
 7. Also install Prettier extension

## Quick Note

1. We will need to install the latest version of the `@types/node` library to work with the axios package
2. Run the following command `pnpm install --save-dev @types/node`
3. Instead of running `ts-node index.ts` we will be using the newer `pnx tsx index.ts` to run the code. (For NPM use `npx tsx index.ts`)
4. Or simply we can install `pnpm install -g tsx` locally.

## First Application

1. Make a network request to fetch some JSON and print the result

Steps we will follow:

1. Take a look at the API we'll use to fetch the data
2. Create a new project directory
3. Create a `package.json` file
4. Install axios to make a request
5. Write code!

We will use the following website to fetch the
data from `jsonplaceholder.typicode.com`.

This is a Fake JSON API.

This will be present in the `fetch-json` folder.

1. To initialize the project we run `pnpm init -y`
2. `-y` is to auto-answer all the questions as Yes.
3. We will create a new file called `index.ts`
4. All the code will go inside `index.ts`
5. To compile and run the code we execute `tsx index.ts`
6. To compile the code only we execute `tsc index.ts`.
   1. This creates a `index.js` file

This is code that we wrote

```javascript
import axios from 'axios';

const url = `https://jsonplaceholder.typicode.com/todos/1`;

const response = await axios.get(url);

console.log(response.data);
```

OUTPUT:

```bash
{ userId: 1, id: 1, title: 'delectus aut autem', completed: false }
```

1. Now we want to print them out in a nicer format.
2. We want to extract all of these into its separate variables
3. And display it nicely.

Now we intentionally write this erroneous code.

```typescript
import axios from 'axios';

const url = `https://jsonplaceholder.typicode.com/todos/1`;

const response = await axios.get(url);

const todo = response.data;
const ID = todo.ID;
const title = todo.Title;
const finished = todo.finished;

console.log(`
  The TODO with ID: ${ID}
  Has a title of: ${title}
  Is it finished? ${finished}
`);
```

Only after we run this code, we get

```bash
  The TODO with ID: undefined
  Has a title of: undefined
  Is it finished? undefined
```

We are getting all undefined is because we are
not accessing the correct properties.

When we inspect the actual data we find that, the actual data was this `{ userId: 1, id: 1, title: 'delectus aut autem', completed: false }`

Since we accessed `ID` instead of `id`, `Title` instead of `title` and `finished` instead of `completed`, we got this error.

No one was there to tell us, that we were doing something wrong. To catch, these errors at compile time, we can take help of TypeScript.

When we define what structure our data will be in advance using interfaces, like

```typescript
interface Todo {
  id: number,
  title: string,
  completed: boolean
}
```

VSCode now starts showing us errors.
![alt text](images/01-introduction/ts-errors.png)

This saves a lot of developer time.

Now it says, `Property ID does not exist. Did you mean 'id'?`

This is helpful and now these can be used to fix the errors at compile time.

```typescript
import axios from 'axios';

const url = `https://jsonplaceholder.typicode.com/todos/1`;

// Interfaces in TypeScript are used to 
// define structure of objects.
// We can freely ignore properties in interfaces
// if we want to
interface Todo {
  id: number,
  title: string,
  completed: boolean
}

const response = await axios.get(url);

// console.log(response.data);

// response.data has properties of
// id, 
// title, 
// completed
const todo = response.data as Todo;
const ID = todo.id;
const title = todo.title;
const completed = todo.completed;

console.log(`
  The TODO with ID: ${ID}
  Has a title of: ${title}
  Is it completed? ${completed}
`);
```

Now if we want to create a reusage logger function
then we may write something like.

```typescript
const logTodo = (id, title, completed) => {
  console.log(`
    The TODO with ID: ${id}
    Has a title of: ${title}
    Is it completed? ${completed}
  `);
}
```

But when we call it like this,

```typescript
// response.data has properties of
// id, 
// title, 
// completed
const todo = response.data as Todo;
const ID = todo.id;
const title = todo.title;
const completed = todo.completed;

logTodo(ID, completed, title);
```

This compiles perfectly fine without any issues, but produces the wrong output.

```bash
  The TODO with ID: 1
  Has a title of: false
  Is it completed? delectus aut autem
```

This can be prevented by specifying the types of the parameters in the log function.

After adding the type annotation to the function parameters:

```typescript
const logTodo = (id: number, title: string, completed: boolean) => {
  console.log(`
    The TODO with ID: ${id}
    Has a title of: ${title}
    Is it completed? ${completed}
  `);
}
```

Now we start getting an error. `Argument of type boolean not assignable to string`, and we can fix the
order of the arguments and the errors go away.

```typescript
logTodo(ID, title, completed);
```