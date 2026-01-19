import React from "react";
import Navbar from "./components/Navbar";
import { Outlet } from 'react-router-dom'

function Layot() {
    return (
        <>
            <Navbar />
            <Outlet />
        </>
    )
}

export default Layot