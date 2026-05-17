import { useReducer } from "react"

export const ReducerHook=()=>{
    const initialState={
        count:0,
    };
    const reducer=(state,action)=>{
        console.log(state,action);
        if(action.type==="increment"){
           return state+1;
        }
        else if(action.type==="decrement"){
           return state-1;
        }
        else if(action.type==="reset"){
            return (state=0);
        }
        else{
            return state;
        }
    }
    const [state,dispatch]=useReducer(reducer,initialState);
    return(
        <>
        <h1>use-Reducer Hook in React.JS</h1>
        <div>
            <h1>{state}</h1>
            <button onClick={()=>dispatch({type:"increment"})}>Increment</button>
            <button onClick={()=>dispatch({type:"decrement"})}>Decrement</button>
            <button onClick={()=>dispatch({type:"reset"})}>Reset</button>
        </div>
        </>
    )
}