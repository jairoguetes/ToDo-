import { useState } from "react"
import { FaTrashAlt, FaEdit, FaArrowUp, FaArrowDown, FaCheck, FaTimes } from 'react-icons/fa'; 

export const ToDoList = () =>{

    // State array to hold all the to-do items string format 
    const [tasks, setTasks] = useState([]);
    // State for the input field where the user types a new task
    const [newTask, setNewTask] = useState("");
    
    // State to track which task's index is currently being edited
    const [editingIndex, setEditingIndex] = useState(null);
    // State to hold the text of the task currently being edited
    const [editedTaskText, setEditedTaskText] = useState(""); 


    // Handles input change for the 'Add Task' field
    function handleInput(event){
        setNewTask(event.target.value)
    }

    // Adds a new task to the 'tasks' array
    function addTask(){
        if(newTask.trim() !== ""){
            // Uses functional update to add the new task to the end of the array
            setTasks( t => [...t, newTask]);
            setNewTask("") // Clear the input field
        }
    }

    // Deletes a task by filtering the array and excluding the item at the given index
    function deleteTask(index){
        const updatedTasks = tasks.filter((_, i) => i !== index);
        setTasks(updatedTasks);
    }

    // Moves a task up one position if it's not already the first item
    function moveTaskUp(index){
        if(index > 0){
            const updatedTasks = [...tasks];
            // Swap the current element with the one before it
            [updatedTasks[index], updatedTasks[index - 1]] = [updatedTasks[index - 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    // Moves a task down one position if it's not already the last item
    function moveTaskDown(index){ 
        if(index < tasks.length - 1){
            const updatedTasks = [...tasks];
            // Swap the current element with the one after it
            [updatedTasks[index], updatedTasks[index + 1]] = [updatedTasks[index + 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    // Initializes the editing mode for a specific task
    function startEdit(index, currentTaskText){
        setEditingIndex(index);          // Set the index of the task being edited
        setEditedTaskText(currentTaskText); // Populate the edit input with the current text
    }

    // Saves the changes made to the task
    function saveEdit(index){
        if(editedTaskText.trim() !== ""){
            // Map over the tasks and replace the item at the correct index
            const updatedTasks = tasks.map((task, i) => 
            i === index ? editedTaskText : task)
            
            setTasks(updatedTasks); // Update the main tasks array
        }

        // Exit editing mode
        setEditingIndex(null); 
        setEditedTaskText("");
    }

    // Cancels the current edit operation without saving
    function cancelEdit(){
        setEditingIndex(null);
        setEditedTaskText("");
    }

    return(
        <div className="toDoList">
            <h1>My To-Do List</h1>
            {/* Input area for adding new tasks */}
            <div className="">
                <input 
                    type="text" 
                    placeholder="Enter a task" 
                    value={newTask} 
                    onChange={handleInput}
                    // Allows pressing 'Enter' to quickly add a task
                    onKeyDown={(e) => e.key === 'Enter' && addTask()}
                />
                <button className="add-button" onClick={addTask}>
                    Add
                </button>
            </div>
            {/* List of tasks */}
            <ol>
                {/* Map through the tasks array to render each list item */}
                {tasks.map((task, index) => 
                <li key={index}>
                    
                    {/* Conditional Rendering: Check if the current task is being edited */}
                    {editingIndex === index ? (
                        // RENDER EDIT MODE: Show input, save, and cancel buttons
                        <>
                            <input
                                type="text"
                                value={editedTaskText}
                                onChange={(e) => setEditedTaskText(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') saveEdit(index);
                                    if (e.key === 'Escape') cancelEdit();
                                }}
                            />
                            {/* save Button */}
                            <button className="save-button" onClick={() => saveEdit(index)}>
                                <FaCheck/> 
                            </button>
                            {/* cancel Button */}
                            <button className="cancel-button" onClick={cancelEdit}>
                                <FaTimes/>
                            </button>
                        </>
                    ) : (
                        // RENDER DISPLAY MODE
                        <>
                            <span className="text">{task}</span>
                            
                            {/* Edit Button: Starts editing mode */}
                            <button className="edit-button" onClick={() => startEdit(index, task)}>
                                <FaEdit/> 
                            </button>
                            
                            {/* Move Up Button */}
                            <button className="move-button" onClick={() => moveTaskUp(index)}>
                                <FaArrowUp/>
                            </button>
                            
                            {/* Move Down Button */}
                            <button className="move-button" onClick={() => moveTaskDown(index)}>
                                <FaArrowDown/>
                            </button>
                            
                            {/* Delete Button */}
                            <button className="delete-button" onClick={() => deleteTask(index)}>
                                <FaTrashAlt/>
                            </button>
                        </>
                    )}
                </li>
                )}
            </ol>
        </div>
    )
}