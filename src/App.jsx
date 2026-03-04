import { Route, Routes } from 'react-router-dom'
import Home from './Home.jsx'
import Bmi from './view/Bmi.jsx'
import Bmr from './view/Bmr.jsx'
import Car from './view/Car.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/bmi" element={<Bmi />} />
      <Route path="/bmr" element={<Bmr />} />
      <Route path="/car" element={<Car />} />
    </Routes>
  )
}
