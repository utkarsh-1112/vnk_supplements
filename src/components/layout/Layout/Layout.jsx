import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import AnnouncementBar from '../AnnouncementBar/AnnouncementBar'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'
import CartDrawer from '../../cart/CartDrawer/CartDrawer'

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main><Outlet /></main>
      <Footer />
      <CartDrawer />
    </>
  )
}
