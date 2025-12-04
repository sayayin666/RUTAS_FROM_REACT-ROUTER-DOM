import Hola from "./Hola"
import Saludo from "./Saludo"
import Mensaje from "./Mensaje"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import NavBar from "./NavBar"

function App() {
  return (
    <div>
      <BrowserRouter>
      <NavBar></NavBar>
      <Routes>
        <Route path="/hola" element={<Hola></Hola>} ></Route>
        <Route path="/" element={<Saludo></Saludo>} ></Route>
        <Route path="/mensaje" element={<Mensaje></Mensaje>} ></Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
