import { Link, Outlet } from 'react-router'

const Layout = () => {
  return (
    <div>
      <nav className="flex gap-6 items-center p-5">
        <Link to="/"><h1>Products</h1></Link>
        <Link to="/about"><h1>Users</h1></Link>
        <Link to="/info"><h1>Info</h1></Link>
      </nav>

      <Outlet />
    </div>
  )
}

export default Layout