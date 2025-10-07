import './App.css'
import AddTodo from './components/AddTodo'
import TodosList from './components/TodosList'
import TodosStore from "./utils/todosContext/TodosStore"

function App() {
  return (
   <TodosStore>
    <AddTodo/>
      <TodosList/>
    </TodosStore>
  )
}

export default App
