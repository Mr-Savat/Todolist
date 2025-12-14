import React, { useState } from 'react';
import TodoInput from './TodoInput';
import TodoList from './TodoList';
import SearchBar from './SearchBar';
import Sidebar from './Sidebar';
const App = () => {
  const [todos, setTodos] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [groups, setGroups] = useState(['General']);
  const [currentGroup, setCurrentGroup] = useState('General');

  const addTodo = (text) => {
    setTodos([...todos, { id: Date.now(), text, group: currentGroup }]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const editTodo = (id, newText) => {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, text: newText } : todo));
  };

  const addGroup = (groupName) => {
    if(groupName && !groups.includes(groupName)) {
      setGroups([...groups, groupName]);
    }
  };

  const deleteGroup = (groupName) => {
    setGroups(groups.filter(g => g !== groupName));
    // បើក្រុមដែលកំពុងមើលត្រូវបានលុប, ប្តូរ currentGroup ទៅក្រុមទីមួយ
    if(currentGroup === groupName) setCurrentGroup(groups[0] || 'General');
    // លុប todos របស់ក្រុមនោះផង
    setTodos(todos.filter(todo => todo.group !== groupName));
  };

  const filteredTodos = todos.filter(todo => 
    todo.text.toLowerCase().includes(searchText.toLowerCase()) &&
    todo.group === currentGroup
  );

  return (
    <div className="app" style={{ display: 'flex', padding: '20px' }}>
      <Sidebar 
        groups={groups} 
        setCurrentGroup={setCurrentGroup} 
        addGroup={addGroup} 
        deleteGroup={deleteGroup} 
      />
      <div style={{ flex: 1, marginLeft: '20px' }}>
        <h1>My To-Do List</h1>
        <SearchBar setSearchText={setSearchText} />
        <TodoInput addTodo={addTodo} />
        <TodoList todos={filteredTodos} deleteTodo={deleteTodo} editTodo={editTodo} />
      </div>
    </div>
  );
};

export default App;