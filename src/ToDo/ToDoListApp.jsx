import Body from '../components/ToDo/Body';
import ToDoInput from '../components/ToDo/ToDoInput';
import './ToDoList.css';

// export default function ToDoList() {
//      return (
//           <Body className="body">
//                <h1 className="heading">To Do List</h1>
//                <span className='subHeading'>Add and Maintain Your Task here</span>
//                <br />
//                <ToDoInput />
//           </Body>
//      )
// }


import React, { useState } from "react";

function TodoList() {

     return (

          <>
               <Body className="body">
                    <div>
                         <h1 className="heading">To Do List</h1>
                         <span className='subHeading'>Add and Maintain Your Task here</span>
                         <br />
                         <div className='tasksAddContainer'>
                              <ToDoInput />
                         </div>
                    </div>

               </Body>
          </>
     );
}

export default TodoList;
