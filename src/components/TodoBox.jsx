import axios from "axios";
import { useContext } from "react";
import { updateTodoStatusAction } from "../utils/todosContext/actions";
import todosContext from "../utils/todosContext/store";

function TodoBox({ todo }) {
    const {dispatchTodos}=useContext(todosContext)
  function handleUpdate() {
    axios.put("http://localhost:3000/todos/" + todo.id, {
      ...todo,
      status: todo.status == "pending" ? "done" : "pending",
    }).then(res=>dispatchTodos(updateTodoStatusAction(res.data)))
  }
  return (
    <div className="todo-box">
      <h2>{todo.task}</h2>
      <h4>{todo.status} </h4>
      <div>
        <button onClick={handleUpdate}>update Status</button>
        <button>delete</button>
      </div>
    </div>
  );
}

export default TodoBox;
