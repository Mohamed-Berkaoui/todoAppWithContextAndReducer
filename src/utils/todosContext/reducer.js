function todosReducer(state,action){
  if(action.type=="ADDTODO"){
    return [...state,action.payload]
  }
  else if(action.type=="GETTODOS"){
    return  action.payload
  }
    else if(action.type=="UPDATETODOSTATUS"){
    return   state.map(todo=>todo.id==action.payload.id?action.payload:todo)
  }
  else{
    return state
  }
}
export default todosReducer
