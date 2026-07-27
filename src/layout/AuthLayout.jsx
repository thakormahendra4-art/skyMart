import React from 'react'
import MyRoutes from '../routes/MyRoutes'
import { Outlet } from 'react-router'

const AuthLayout = () => {
  return (
    <div>
      <Outlet/>
    </div>
  )
}

export default AuthLayout
