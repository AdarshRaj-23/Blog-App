import React, { useState } from 'react'
import {Container, Logo, LogoutBtn} from '../index'
import { Link } from 'react-router-dom'
import {useSelector} from 'react-redux'
import { useNavigate } from 'react-router-dom'

function Header() {
  const authStatus = useSelector((state) => state.auth.status)
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    {
      name: 'Home',
      slug: "/",
      active: true
    }, 
    {
      name: "Sign in",
      slug: "/login",
      active: !authStatus,
  },
  {
      name: "Sign up",
      slug: "/signup",
      active: !authStatus,
  },
  {
      name: "All Posts",
      slug: "/all-posts",
      active: authStatus,
  },
  {
      name: "Add Post",
      slug: "/add-post",
      active: authStatus,
  },
  ]


  const handleNavigate = (slug) => {
    setIsMenuOpen(false)
    navigate(slug)
  }

  return (
    <header className='sticky top-0 z-40 border-b border-gray-400 bg-gray-400 text-gray-800'>
      <Container>
        <nav className='flex items-center relative'>
          <div className='mr-4'>
            <Link to='/'>
              <Logo width='100px'   />

              </Link>
          </div>
          {/* Mobile menu toggle (visible below ~640px, close to 600px requirement) */}
          <button
            aria-label='Open menu'
            className='sm:hidden ml-auto inline-flex items-center justify-center rounded-full p-2 bg-gray-500 hover:bg-gray-600 text-white cursor-pointer'
            onClick={() => setIsMenuOpen((v) => !v)}
          >
            <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='currentColor' className='w-6 h-6'>
              <rect x='3' y='6' width='18' height='2' rx='1' />
              <rect x='3' y='11' width='18' height='2' rx='1' />
              <rect x='3' y='16' width='18' height='2' rx='1' />
            </svg>
          </button>

          {/* Desktop nav */}
          <ul className='hidden sm:flex ml-auto items-center gap-2'>
            {navItems.map((item) => 
            item.active ? (
              <li key={item.name}>
               <button
                    onClick={() => handleNavigate(item.slug)}
                    className="inline-block px-6 py-2 font-bold text-black hover:bg-gray-700 cursor-pointer rounded"
                    > {item.name}
                </button>

              </li>
            ) : null
            )}
            {authStatus && (
              <li>
                <LogoutBtn />
              </li>
            )}
          </ul>

          {/* Mobile dropdown */}
          {isMenuOpen && (
            <div className='sm:hidden absolute right-0 top-full mt-2 w-48 rounded-lg border bg-gray-400 shadow-md p-2 z-50'>
              <ul className='flex flex-col gap-1'>
                {navItems.map((item) => (
                  item.active ? (
                    <li key={item.name}>
                      <button
                        onClick={() => handleNavigate(item.slug)}
                        className='w-full text-left px-4 py-2 bg-gray-400 text-black hover:bg-gray-800 font-bold cursor-pointer'
                      >
                        {item.name}
                      </button>
                    </li>
                  ) : null
                ))}
                {authStatus && (
                  <li className='px-2 pt-1'>
                    <LogoutBtn />
                  </li>
                )}
              </ul>
            </div>
          )}
        </nav>
        </Container>
    </header>
  )
}

export default Header