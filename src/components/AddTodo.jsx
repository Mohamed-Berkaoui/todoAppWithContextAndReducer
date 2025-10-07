import { useContext } from "react";
import todosContext from "../utils/todosContext/store";
import { addTodoAction } from "../utils/todosContext/actions";
import axios from "axios";

function AddTodo() {
        const {dispatchTodos}=useContext(todosContext)
  return (
    <div className="add-todo">
      <h2>Add New Todo</h2>

      <form onSubmit={e=>{
        e.preventDefault()
        const todo={task:e.target.task.value,status:"pending"}
        axios.post('http://localhost:3000/todos',todo)
        .then(res=>   dispatchTodos(addTodoAction(res.data)))
        .catch(e=>console.log(e))
      }}>
        <input type="text" name="task" />
        <button>add</button>
      </form>
    </div>
  );
}

export default AddTodo;
