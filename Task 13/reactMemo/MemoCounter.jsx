import { memo,useRef } from "react"

export const MemoCounter=()=>{
    const counterVal=useRef(0);
    return(
        <>
    <div>
        <h2>Nothing changed but I am rendering I donot need to render</h2>
        <span>{counterVal.current++} time(s)</span>
    </div>
        </>
    )
}
