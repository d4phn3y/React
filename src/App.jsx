import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Drinks from "./pages/Drinks"
import Drink from './pages/Drink'
import Card from "./pages/Card"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import Header from "./components/Header"
import Footer from "./components/Footer"
import Alcoholic from "./pages/Alcoholic";
import Favorites from "./pages/Favorites";

function App() {

  return (
    <BrowserRouter>
    <Header />
    <div className="container mx-auto">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/alcoholic" element={<Alcoholic />} />
        <Route path="/drinks" element={<Drinks />} />
        <Route path="/drinks/:id" element={<Drink />} /> 
        <Route path="/drink/:id"  element={<Drink />} />
        <Route path="/card" element={<Card />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />}>
        </Route>
        <Route path="/favorites" element={<Favorites />} />
    </Routes>
    </div>
    <Footer />
    </BrowserRouter>
  )
}

export default App
