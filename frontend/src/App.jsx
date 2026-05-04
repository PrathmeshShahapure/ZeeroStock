
import {  Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import HomePage from './pages/HomePage'
import InventoryPage from './pages/InventoryPage'
import Navbar from './components/Navbar'
import ProductPage from './pages/ProductPage'
import EditProductPage from './pages/EditProductPage'


function App() {

  return (
    <>
    <Navbar />
    <Toaster   position="top-right"
  reverseOrder={false}/>
    <Routes >
      <Route path="/" element={<HomePage />} />
      <Route path="/inventory" element={<InventoryPage />} />
      <Route path="/product/:id" element={<ProductPage />} />
      <Route path="/edit-product/:id" element={<EditProductPage />} />
    </Routes>
    </>
  )
}

export default App
