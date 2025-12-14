import React, { useState, useEffect } from 'react';
import TodoInput from './TodoInput';
import TodoList from './TodoList';
import SearchBar from './SearchBar';
import Sidebar from './Sidebar';

const App = () => {
  // Load from localStorage or default empty array
  const [todos, setTodos] = useState(() => {
    return JSON.parse(localStorage.getItem('todos')) || [];
  });
  const [groups, setGroups] = useState(() => {
    return JSON.parse(localStorage.getItem('groups')) || [];
  });
  const [currentGroup, setCurrentGroup] = useState(() => {
    return localStorage.getItem('currentGroup') || '';
  });
  const [searchText, setSearchText] = useState('');

  // Save todos, groups, currentGroup to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem('groups', JSON.stringify(groups));
  }, [groups]);

  useEffect(() => {
    localStorage.setItem('currentGroup', currentGroup);
  }, [currentGroup]);

  const addTodo = (text) => {
    if(!currentGroup) {
      alert('Please select a group first!');
      return;
    }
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
      setCurrentGroup(groupName);
    }
  };

  const deleteGroup = (groupName) => {
    setGroups(groups.filter(g => g !== groupName));
    setTodos(todos.filter(todo => todo.group !== groupName));
    if(currentGroup === groupName) setCurrentGroup('');
  };

  const filteredTodos = todos.filter(todo => 
    todo.text.toLowerCase().includes(searchText.toLowerCase()) &&
    todo.group === currentGroup
  );

  return (
    <div style={{ display: 'flex', padding: '20px' }}>
      <Sidebar 
        groups={groups} 
        currentGroup={currentGroup}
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
