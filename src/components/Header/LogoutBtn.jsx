import React from 'react'
import {useDispatch} from 'react-redux'
import authService from '../../appwrite/auth'
import {logout} from '../../store/authSlice'

function LogoutBtn() {
    const dispatch = useDispatch()
    const logoutHandler = () => {
        authService.logout().then(() => {
            dispatch(logout())
        })
    }
  return (
    <button
    className="inline-block px-6 py-2 font-bold text-black bg-gray-400 hover:bg-gray-700 cursor-pointer rounded-lg"
    onClick={logoutHandler}
    >Logout</button>
  )
}

export default LogoutBtn