
import './App.css'
import { Route, Routes } from 'react-router-dom'
import MainTeacher from '../Page/MainTeacher'
import MainPosition from '../Page/MainPosition'

function App() {

  return (
    <div>
      <Routes>
        <Route path='/' element={<MainTeacher></MainTeacher>}></Route>
        <Route path='/position' element={<MainPosition></MainPosition>}></Route>
      </Routes>

    </div>
  )
}

export default App

