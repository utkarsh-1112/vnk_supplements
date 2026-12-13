import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout/Layout'
import Home from './pages/Home/Home'
import Collection from './pages/Collection/Collection'
import ProductDetail from './pages/ProductDetail/ProductDetail'
import Contact from './pages/Contact/Contact'
import Blogs from './pages/Blogs/Blogs'
import Signup from './pages/Signup/signup'
import Login from './pages/Login/login'
import Account from './pages/Account/Account'
import Orders from './pages/Orders/Orders'
import Addresses from './pages/Addresses/Addresses'
import ProtectedRoute from './components/common/ProtectedRoute/ProtectedRoute'
import NotFound from './pages/NotFound/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>

        <Route element={<ProtectedRoute />}>
          <Route path="/account" element={<Account />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/addresses" element={<Addresses />} />
        </Route>
        <Route path="/" element={<Home />} />
        <Route path="/collections/:slug" element={<Collection />} />

        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
