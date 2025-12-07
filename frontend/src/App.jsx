import { useState } from 'react'
import './App.css'
import Login from './components/Login'
import { Route, Routes } from 'react-router-dom'
import Main from './components/Main'
import PrivatRoutes from './components/PrivatRoutes'
import Dashboard from './components/Dashboard'
import FeedbackForm from './components/Feedbackform'

function App() {
  

  return (
    <>
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route element={<PrivatRoutes/>}>
        <Route path='/e' element={<Main child={<Dashboard/>}/>}/>
        <Route path='/a' element={<Main child={<FeedbackForm/>}/>}/>
        </Route>
      </Routes>
    </>
  )
}

export default App
