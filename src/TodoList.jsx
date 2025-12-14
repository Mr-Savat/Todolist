import React from 'react';
import TodoItem from './TodoItem';

const TodoList = ({ todos, deleteTodo, editTodo }) => {
  return (
    <div>
      {todos.length === 0 ? <p>No tasks found</p> :
        todos.map(todo => (
          <TodoItem key={todo.id} todo={todo} deleteTodo={deleteTodo} editTodo={editTodo} />
        ))
      }
    </div>
  );
};

export default TodoList;

