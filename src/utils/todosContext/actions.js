export const getTodosAction = (data) => ({
  type: "GETTODOS",
  payload: data,
});
export const addTodoAction = (data) => ({
  type: "ADDTODO",
  payload: data,
});
export const updateTodoStatusAction=data=>({type:"UPDATETODOSTATUS",payload:data})