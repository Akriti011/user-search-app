import React from 'react';

const UserList = ({ users, searchTerm }) => {
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

return (
  <ul>
    {filteredUsers.length > 0 ? (
      filteredUsers.map((user, index) => (
        <li key={index} className="user-item">
          <img src={user.avatar} alt={user.name} />
          <span>{user.name}</span>
        </li>
      ))
    ) : (
      <li>No users found</li>
    )}
  </ul>
);
};

export default UserList;
