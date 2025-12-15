import React, { useState } from 'react';

const Sidebar = ({ groups, currentGroup, setCurrentGroup, addGroup, deleteGroup }) => {
  const [newGroup, setNewGroup] = useState('');

  const handleAddGroup = () => {
    if (newGroup.trim() !== '') {
      addGroup(newGroup.trim());
      setNewGroup('');
    }
  };

  return (
    <div className="bg-white/85 rounded-2xl shadow-lg p-4 md:p-5 h-fit">
      <h3 className="text-lg font-bold text-gray-800 mb-4">Groups</h3>
      <ul className="mb-4 max-h-60 overflow-y-auto">
        {groups.map(group => (
          <li key={group} className={`flex justify-between items-center p-3 rounded-lg mb-2 ${group === currentGroup ? 'bg-blue-50' : 'hover:bg-gray-50'}`}>
            <span
              className={`cursor-pointer font-medium ${group === currentGroup ? 'text-blue-600' : 'text-gray-700'}`}
              onClick={() => setCurrentGroup(group)}
            >
              {group}
            </span>
            <button onClick={() => deleteGroup(group)} className="text-red-500 hover:text-red-700 text-sm font-semibold">X</button>
          </li>
        ))}
      </ul>
      <div>
        <input
          type="text"
          placeholder="New group..."
          value={newGroup}
          onChange={(e) => setNewGroup(e.target.value)}
           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-2"
        />
        <button onClick={handleAddGroup} className="w-full px-4 py-3 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600 transition-colors duration-200">Add Group</button>
      </div>
    </div>
  );
};

export default Sidebar;
