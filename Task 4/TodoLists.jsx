import { FaCheck } from "react-icons/fa6";
import { MdDeleteForever } from "react-icons/md";

export const TodoLists=({currElem,handleDeleteButton,checked,handleCheckedButton})=>{

     return(
                    <li className="todo-item">
                        <span className={checked?"checkList":"notCheckList"}>{currElem.content}</span>
                        <button><FaCheck className="check-btn" onClick={()=>handleCheckedButton(currElem.id)}/></button>
                        <button onClick={()=>handleDeleteButton(currElem.id)}><MdDeleteForever className="delete-btn"/></button>
                    </li>
                )
}