import React, { useState } from 'react';

const Sidebar = ({ groups, currentGroup, setCurrentGroup, addGroup, deleteGroup }) => {
  const [newGroup, setNewGroup] = useState('');

  const handleAddGroup = () => {
    if(newGroup.trim() !== '') {
      addGroup(newGroup.trim());
      setNewGroup('');
    }
  };

  return (
    <div style={{ width: '200px', borderRight: '1px solid gray', paddingRight: '10px' }}>
      <h3>Groups</h3>
      <ul>
        {groups.map(group => (
          <li key={group} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <span 
              style={{ cursor: 'pointer', fontWeight: group === currentGroup ? 'bold' : 'normal' }} 
              onClick={() => setCurrentGroup(group)}
            >
              {group}
            </span>
            <button onClick={() => deleteGroup(group)} style={{ color: 'red', fontSize: '12px' }}>X</button>
          </li>
        ))}
      </ul>
      <div style={{ marginTop: '10px' }}>
        <input 
          type="text" 
          placeholder="New group..." 
          value={newGroup} 
          onChange={(e) => setNewGroup(e.target.value)} 
          style={{ width: '100%', padding: '3px' }}
        />
        <button onClick={handleAddGroup} style={{ marginTop: '5px', width: '100%' }}>Add Group</button>
      </div>
    </div>
  );
};

export default Sidebar;
