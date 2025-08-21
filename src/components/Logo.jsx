import React from 'react'
import logoimage from '../assets/LOGO.png'

function Logo({width = '100px'}) {
  return (
    <div>
      <img 
      src={logoimage} alt="logo" style={{width,height:'auto'}} />
    </div>
  )
}

export default Logo