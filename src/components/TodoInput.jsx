import React, { useState } from 'react';

const TodoInput = ({ addTodo }) => {
  const [text, setText] = useState('');

  const handleAdd = () => {
    if(text.trim() !== '') {
      addTodo(text);
      setText('');
    }
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <input 
        type="text" 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="Write a task..."
        style={{ padding: '5px', width: '70%' }}
      />
      <button onClick={handleAdd} style={{ padding: '5px 10px', marginLeft: '10px' }}>Add</button>
    </div>
  );
};

export default TodoInput;
