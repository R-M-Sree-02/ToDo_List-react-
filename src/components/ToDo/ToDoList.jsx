import { useState } from "react";

export default function ToDoList({ values,toggleStatus,deleteTask }) {

     return (
          <ul id="tasksContainer">
               {values.map((item, index) => (
                    <li key={index}>
                         <span className={item.style}>{item.taskContent}</span>
                         <button className="status" onClick={() => toggleStatus(index)}>{item.status} </button>
                         <button className="delete" onClick={() => deleteTask(index)}>Delete</button>
                    </li>
               ))}
          </ul>
     );
}
