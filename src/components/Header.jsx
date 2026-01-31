import React from 'react'

const Header = () => {
  return (
    <nav className='w-full z-50 transition-all duration-300 bg-white'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center h-14 sm:h-16 md-h-20'>
          <div className='flex items-center space-x-1 group cursor-poiter'>
            <div>
                <img src='logo.png' alt="Cabbage" className=''/>
            </div>
            <span className='text-lg sm:text-xl md:text-2xl text-[#232323] font-extrabold'>Cabbage</span>
          </div>

          {/* Nav Links */}
          <div className='hidden md:flex items-center space-x-6 lg:space-x-8 text-[#0A2C3D] font-bold'>
            <a href="#home" className=''>Home</a>
            <a href="#about" className=''>About</a>
            <a href="#shop" className=''>Shop</a>
            <a href="#pages" className=''>Pages</a>
            <a href="#blog" className=''>Blog</a>
            <a href="#contact" className=''>Contact</a>
          </div>

          <div className='flex items-center'>
            <img src='heart.png'/>
            <img src='user.png'/>
            <img src='cart.png'/>
          </div>

          <button className='text-white bg-[#80B500] p-4'>GET A QUATE</button>
        </div>
      </div>
    </nav>
  )
}

export default Header
