import { useContext } from "react"
import style from "../styles/todoList.module.css"
import TodoBox from "./TodoBox"
import todosContext from "../utils/todosContext/store"
function TodosList() {
    const {todos}=useContext(todosContext)
    console.log("🚀 ~ TodosList ~ todos:", todos)
  return (
    <div className={style.todoList}>
        {todos.map((todo,i)=><TodoBox key={i} todo={todo}/>)}
    
    </div>
  )
}

export default TodosList