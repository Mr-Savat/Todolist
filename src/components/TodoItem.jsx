import React, { useState } from 'react';
import saveicon from "../assets/saveicon.png"
import editeicon from '../assets/editicon.png'
import deleteicon from "../assets/deleteicon.png"
function TodoItem({ todo, deleteTodo, editTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const handleEdit = () => {
    editTodo(todo.id, newText);
    setIsEditing(false);
  };

  return (
    <div className='flex flex-col sm:flex-row sm:items-center justify-between p-3 mb-3 bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300 hover:border-blue-200'>
      {isEditing ? (
        <>
          <div className='flex flex-col sm:flex-row w-full gap-2'>
            <input value={newText} onChange={(e) => setNewText(e.target.value)} className='flex-1 px-4 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent' />
            <button onClick={handleEdit} className="flex items-center justify-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors duration-200 mt-2 sm:mt-0 sm:ml-2"> <img src={saveicon} alt="saveicon" className="w-4 h-4 mr-2" />Save</button>
          </div>
        </>
      ) : (
        <div className='flex flex-col sm:flex-row sm:items-center w-full gap-3'>
          <span className='flex-1 text-gray-800 text-base '>{todo.text}</span>
          <div className='flex gap-2 mt-2 sm:mt-0'>
            <button onClick={() => setIsEditing(true)} className="flex items-center justify-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200 mt-2 sm:mt-0 sm:ml-2"> <img src={editeicon} alt="saveicon" className="w-4 h-4 mr-2" />Edit</button>
            <button className="flex items-center justify-center px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-200 mt-2 sm:mt-0 sm:ml-2" onClick={() => deleteTodo(todo.id)}> <img src={deleteicon} alt="deleteicon" className="w-5 h-4 mr-2 mt-1" />Delete</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TodoItem;
