import React, { use } from 'react';

const UserDetails2 = ({ userPromise }) => {
    const userData = use(userPromise);
    const {id, name, username, email, phone, website} = userData;
  return (
    <div>
      <h2>User Details 2</h2>
      <p>{id}</p>
      <p>{name}</p>
      <p>{username}</p>
      <p>{email}</p>
      <p>{phone}</p>
      <p>{website}</p>
    </div>
  );
};

export default UserDetails2;