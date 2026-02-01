import { Heart, User, ShoppingCart, Menu, X } from "lucide-react"
import {useState} from 'react'

const Header = () => {

  const menuIems = ['Home', 'About', 'Shop', 'Pages', 'Blog', 'Contact']
  const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false)

  return (
    <nav className='bg-white px-4 py-5'>
        <div className='md:max-w-9/10 mx-auto flex justify-between items-center'>
          <div className='flex items-center cursor-pointer drop-shadow-lg/25'>
            <img src='logo.png' alt="Cabbage" className='px-2'/>
            <span className='text-xl md:text-3xl text-[#232323] font-bold font-inter'>Cabbage</span>
          </div>

          <div className='flex items-center gap-2 md:gap-4 xl:gap-12'>
            <div className="hidden lg:flex items-center space-x-3 lg:space-x-6 xl:space-x-12 text-[#0A2C3D] font-bold font-nunito text-[1.0625rem]">
              {menuIems.map((item) => (
                <a href="" key={item} className="hover:text-[#80B500] drop-shadow-lg/25 cursor-pointer transition-colors">{item}</a>
              ))}
            </div>

            <div className='flex items-center gap-3 scale-75 md:scale-100'>
              <div className="p-2 bg-gray-100 rounded-full hover:bg-lime-200 cursor-pointer"><Heart size={20} color={'#80B500'} /></div>
              <div className="p-2 bg-gray-100 hover:bg-lime-200 text-white rounded-full cursor-pointer"><User size={20} color={'#80B500'} /></div>
              <div className="relative p-2 bg-gray-100 hover:bg-lime-200 rounded-full cursor-pointer"><ShoppingCart size={20} color={'#80B500'} />
                <span className="absolute -top-1 -right-1 bg-[#8bc34a] text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">4</span>
              </div>
            </div>

            <button className='hidden md:block text-white bg-[#80B500] px-5 py-3 cursor-pointer'>GET A QUATE</button>

            <button className='lg:hidden cursor-pointer text-[#232323] hover:text-gray-500'
                  onClick={() => setMobileMenuIsOpen((prev) => !prev)}>
                  {mobileMenuIsOpen ? (<X />) : (<Menu />)}
            </button>
          </div>
        </div>

        {mobileMenuIsOpen && (
        <div className='lg:hidden flex flex-col gap-3 py-3'>
          <div className="flex flex-col items-center border-t pt-3 border-t-lime-500 text-[#0A2C3D] font-bold font-nunito text-sm space-y-3 backdrop-blur-sm slideFromTop">
              {menuIems.map((item) => (
                <a href="#" key={item} onClick={() => setMobileMenuIsOpen(false)} className="hover:text-[#80B500] drop-shadow-lg/25 cursor-pointer transition-colors">{item}</a>
              ))}
          </div>
          <button onClick={() => setMobileMenuIsOpen(false)} className='md:hidden text-white bg-[#80B500] p-2 hover:text-[#0A2C3D] cursor-pointer transition-colors'>GET A QUATE</button>
        </div>
        )}
    </nav>
  )
}

export default Header
