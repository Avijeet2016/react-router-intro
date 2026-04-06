import React from 'react';
import Header from '../Header/Header';
import { Outlet } from 'react-router';
import Nav from '../Nav/Nav';
import Sidebar from '../Sidebar/Sidebar';
import './Root.css';

const Root = () => {
  const isNavigating = Boolean(navigation.location);
    return (
      <div>
        <Nav></Nav>
        <div className='root-side-home'>
          <Header></Header>
          <Sidebar></Sidebar>
        </div>
        {isNavigating && <span>Loading...</span>}
        <Outlet></Outlet>
      </div>
    );
};

export default Root;