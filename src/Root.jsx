import React from 'react';
import { Outlet } from 'react-router';
import Navbar from './Components/Navbar/Navbar';

const Root = () => {
    return (
        <>
        <Navbar></Navbar>
        <Outlet />
        </>
    );
};

export default Root;