import React, { Suspense, useState } from 'react';
import { Link, Navigate } from 'react-router';
import UserDetails2 from '../UserDetails2/UserDetails2';

const User = ({user}) => {
    const [open, setOpen] = useState(false);
    const {id, name, email, phone} = user;
    const [visitHome, setVisitHome] = useState(false);

    const userPromise = fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then(res => res.json());

    const divStyle = {
      border: "1px solid yellow",
      margin: "10px",
      padding: "10px",
      width: "400px",
      borderRadius: "15px"
    };

    if(visitHome) {
      return <Navigate to="/"></Navigate>
    }
    return (
      <div style={divStyle}>
        <h3>ID: {id}</h3>
        <h2>Name: {name}</h2>
        <h3>Email: {email}</h3>
        <h4>Phone: {phone}</h4>
        <Link to={`/users/${id}`}>Show Details</Link>
        <button onClick={() => setOpen(!open)}>
          {open ? "Hide" : "Show"} Info
        </button>
        {open && (
          <Suspense fallback="<span>Loading...</span>">
            <UserDetails2 userPromise={userPromise}></UserDetails2>
          </Suspense>
        )}
        <button onClick={()=>setVisitHome(true)}>Visit Home</button>
      </div>
    );
};

export default User;