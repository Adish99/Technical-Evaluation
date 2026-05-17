import { useReducer } from "react"

export const SuperButton=()=>{
    const initialState={
        count:0
    };
    const reducer=(state,action)=>{
switch(action.type){
    case "Increment":
        return {count:state.count+1};

        case "Decrement":
            return {count:state.count-1};

            case "Reset":
                return {count:0};

                default:
                    return state;
}
    }
    const [state,dispatch]=useReducer(reducer,initialState);
    return(
        <>
        <h1>useReducer Hook in React.JS</h1>
        <h2>Count:{state.count}</h2>
        <button onClick={()=>dispatch({type:"Increment"})}>Increment</button>
        <button onClick={()=>dispatch({type:"Decrement"})}>Decrement</button>
        <button onClick={()=>dispatch({type:"Reset"})}>Reset</button>
        </>
    )
}