import axios from 'axios';

const logTodo = (id: number, title: string, completed: boolean) => {
  console.log(`
    The TODO with ID: ${id}
    Has a title of: ${title}
    Is it completed? ${completed}
  `);
}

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

logTodo(ID, title, completed);