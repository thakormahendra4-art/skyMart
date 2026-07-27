import React, { useContext } from 'react'
import { Navigate, Outlet } from 'react-router'
import { MyStore } from '../context/MyContext'

const PublicRoutes = () => {

const { loggedInUser } = useContext(MyStore)


if(loggedInUser){

    return <Navigate to="/home" replace />
    
}

  return <Outlet/>
}
export default PublicRoutes
