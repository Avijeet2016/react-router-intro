import React from 'react';
import Mobile from '../Mobile/Mobile';
import Laptop from '../Laptop/Laptop';
import AuthLayout from '../AuthLayout/AuthLayout';
import Login from '../AuthLayout/Login/Login';
import Logout from '../AuthLayout/Logout/Logout';
import { Link, NavLink } from 'react-router';
import './Nav.css';

const Nav = () => {
    return (
      <div>
        <ul className="nav-items">
          <NavLink to="/">Home</NavLink>
          <NavLink to='/mobile'>
            Mobile
          </NavLink>
          <NavLink to='/laptop'>
            Laptop
          </NavLink>
          <NavLink to='/auth'>
            Auth
          </NavLink>
          <NavLink to='/auth/login'>
            Login
          </NavLink>
          <NavLink to='/auth/logout'>
            Logout  
        </NavLink>
        <NavLink to="/users">Users</NavLink>
        <NavLink to="/users2">Users2</NavLink>
        <NavLink to="/posts">Posts</NavLink>
        </ul>
      </div>
    );
};

export default Nav;