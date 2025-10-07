import axios from "axios";
import { useEffect, useReducer } from "react";
import todosReducer from "./reducer";
import { getTodosAction } from "./actions";
import todosContext from "./store"
function TodosStore({children}) {
  const [todos, dispatchTodos] = useReducer(todosReducer, []);
  useEffect(function () {
    axios
      .get("http://localhost:3000/todos")
      .then((res) => dispatchTodos(getTodosAction(res.data))).catch;
  }, []);
  return (
    <todosContext.Provider value={{todos,dispatchTodos}}>
      {children}
      </todosContext.Provider>
  );
}

export default TodosStore;
