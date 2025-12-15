import React, { useState, useEffect } from 'react';
import { Sidebar, SearchBar, TodoInput, TodoList } from './components';
import background from "./assets/background.jpg"
const App = () => {
  // Load from localStorage or default empty array
  const [todos, setTodos] = useState(() => {
    return JSON.parse(localStorage.getItem('todos')) || [];
  });

  const defaultGroups = ['Work', 'Study'];

  const [groups, setGroups] = useState(() => {
    const savedGroups = JSON.parse(localStorage.getItem('groups'));
    return savedGroups && savedGroups.length > 0 ? savedGroups : defaultGroups;
  });

  // const [groups, setGroups] = useState(() => {
  //   return JSON.parse(localStorage.getItem('groups')) || [];
  // });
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
    if (!currentGroup) {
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
    if (groupName && !groups.includes(groupName)) {
      setGroups([...groups, groupName]);
      setCurrentGroup(groupName);
    }
  };

  const deleteGroup = (groupName) => {
    setGroups(groups.filter(g => g !== groupName));
    setTodos(todos.filter(todo => todo.group !== groupName));
    if (currentGroup === groupName) setCurrentGroup('');
  };

  const filteredTodos = todos.filter(todo =>
    todo.text.toLowerCase().includes(searchText.toLowerCase()) &&
    todo.group === currentGroup
  );

  return (
    <div className="min-h-screen bg-cover bg-center p-4 md:p-6" style={{ backgroundImage: `url(${background})` }}>
      <div className="flex flex-col lg:flex-row gap-4 md:gap-6 max-w-7xl mx-auto ">
        <div className="w-full lg:w-1/4">
          <Sidebar
            groups={groups}
            currentGroup={currentGroup}
            setCurrentGroup={setCurrentGroup}
            addGroup={addGroup}
            deleteGroup={deleteGroup}
          />
        </div>
        <div className="w-full lg:w-3/4 bg-white/85 rounded-2xl shadow-lg p-4 md:p-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">My To-Do List</h1>
          <SearchBar setSearchText={setSearchText} />
          <TodoInput addTodo={addTodo} />
          <TodoList todos={filteredTodos} deleteTodo={deleteTodo} editTodo={editTodo} />
        </div>
      </div>
    </div>
  );
};

export default App;
