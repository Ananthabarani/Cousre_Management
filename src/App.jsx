import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './pages/Layout'
import CourseList from './pages/CourseList'
import SignUp from './pages/SignUp'
import Login from './pages/Login'
import UpdateCourse from './pages/UpdateCourse'
import AddCourse from './pages/AddCourse'
import Cart from './pages/cart'
import './App.css' 
import ProtectedRoutes from './routes/ProtectedRoutes'


const App = () => {
  let myRouter = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          path: '/',
          element:(   <ProtectedRoutes>
                        <CourseList />
                     </ProtectedRoutes>)
        },
        {
          path: '/login',
          element: <Login />
        },
        {
          path: '/signup',
          element: <SignUp />
        },
        {
          path: '/cart',
          element:<Cart/>
        },
        {
          path: '/update/:id',
          element: <UpdateCourse />
        },
        {
          path: '/add',
          element: <AddCourse />
        }
      ]
    }
  ])

  return <RouterProvider router={myRouter} />
}

export default App
