import React, { useContext } from 'react'
import { Navigate, Outlet } from 'react-router'
import { MyStore } from '../context/MyContext'

const ProtectedRoute = () => {

const { loggedInUser } = useContext(MyStore)


if(!loggedInUser){

    return <Navigate to="/" replace />
    
}

  return <Outlet/>
}
export default ProtectedRoute
