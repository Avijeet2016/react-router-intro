import React from 'react';
import { useLoaderData } from 'react-router';

const UserDetails = () => {
    const user = useLoaderData();
    const {website, name} = user;
    return (
        <div>
            <h2>User Details Here</h2>
            <h2>Name: {name}</h2>
            <h3>Website: {website}</h3>
        </div>
    );
};

export default UserDetails;