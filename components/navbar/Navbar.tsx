import { Suspense } from 'react'
import Container from '../global/Container'
import CartButton from './CartButton'
import DarkMode from './DarkMode'
import LinksDropdown from './LinksDropdown'
import Logo from './Logo'
import NavSearch from './NavSearch'

function Navbar() {
  return (
    <nav className="border-b">
      <Container className="flex flex-wrap justify-between items-center gap-4 py-4 sm:py-8">
        <Logo />
        <div className="order-last w-full sm:order-none sm:w-auto sm:flex-1 sm:flex sm:justify-center">
          <Suspense>
            <NavSearch />
          </Suspense>
        </div>
        <div className="flex gap-4 items-center">
          <CartButton />
          <DarkMode />
          <LinksDropdown />
        </div>
      </Container>
    </nav>
  )
}

export default Navbar
