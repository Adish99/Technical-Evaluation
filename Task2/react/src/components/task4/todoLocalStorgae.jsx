export const todoKey="todoData";
export const GetTodoLocalStorage=()=>{
    const rawData=localStorage.getItem(todoKey);
    if(!rawData) return [];
    return JSON.parse(rawData);
}
export const SetTodoLocalStorage=(task)=>{
    localStorage.setItem(todoKey,JSON.stringify(task));
}
