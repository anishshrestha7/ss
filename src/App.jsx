import Header from "./comp/Header"
import Footer from "./comp/Footer"
import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Category from "./pages/Category"
import Aa from "./pages/Aa"
import Details from "./pages/Details"


 

function App()
{
  return (
    <>
    <Aa/>
    <Header/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/category/:categorId" element={<Category/>}/>
      <Route path="/details/:id" element={<Details/>}/>
    </Routes>
    <Footer/> 
    </>
  )
}
export default App