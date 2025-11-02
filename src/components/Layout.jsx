import { Outlet } from 'react-router-dom'
import Navigation from './Navigation'

const Layout = () => {
  return (
    <>
      <Navigation />
      <main style={{ marginTop: 64, minHeight: 'calc(100vh - 64px)' }}>
        <Outlet />
      </main>
    </>
  )
}

export default Layout

