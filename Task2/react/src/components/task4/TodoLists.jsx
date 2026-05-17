import { IoMdCheckmark } from "react-icons/io";
import { MdDeleteForever } from "react-icons/md";

export const TodoLists=({data,onDeleteProps,checked,onhandleCheckedTodo})=>{
    return(
        <li className="todo-item">
                    <span className={checked?"checkList":"notCheckList"}>{data}</span>
                    <button className="check-button" onClick={()=>onhandleCheckedTodo(data)}><IoMdCheckmark  className="check-btn"/>
                    </button>
                    <button className="delete-button" onClick={()=>onDeleteProps(data)}> <MdDeleteForever className="delete-btn" /> </button>
                </li>
    )
}