import axios from 'axios';
const url = `https://jsonplaceholder.typicode.com/todos/1`;
const response = await axios.get(url);
console.log(response.data);
