import { useState } from "react";
import ToDoList from './ToDoList';

export default function ToDoInput() {

     const [inputValue, setInputValue] = useState("");
     const [items, setItems] = useState([]);


     const handleAddItem = () => {
          if (inputValue.trim().length < 5)
               return;
          setItems([...items, { taskContent: inputValue, status: "Pending", style: "taskText" }]);
          setInputValue("");
     };

     function toggleStatus(index) {
          if (items[index].status === "Pending") {
               items[index].status = "Completed";
               items[index].style = "taskText completed";
               // console.log("------------------------------");
          } else {
               items[index].status = "Pending";
               items[index].style ="taskText";
          }
          setItems([...items]);
          console.log(index, items[index].status, items[index].style);
     }

     function deleteTask(index) {
          console.log(index);
          items.splice(index, 1);
          setItems([...items]);
     }

     return (
          <>
               <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value, "Pending")} placeholder="Enter Tasks..." className="taskInput" />
               <button onClick={handleAddItem} className="addButton">Add</button>

               <ToDoList values={items} toggleStatus={toggleStatus} deleteTask={deleteTask}></ToDoList>
          </>
     );
}
