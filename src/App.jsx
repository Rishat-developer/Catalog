import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './pages/login/Login'
import Layot from './Layot'
import Profile from './pages/profile/Profile'
import Catalog from './pages/catalog/Catalog'
import Cart from './pages/cart/Cart'
import Product from './pages/product/Product'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layot />}>
          <Route path='catalog' element={<Catalog />} />
          <Route path='product' element={<Product />} />
          <Route path='cart' element={<Cart />} />
          <Route path='profile' element={<Profile />} />
        </Route>
        <Route path='/login' element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;
