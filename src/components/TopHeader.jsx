import React from 'react'

const TopHeader = () => {
  return (
    <div className='bg-[#0a472e] flex justify-around'>
        <div className='flex justify-between'>
            <div className='flex items-center p-4'>
                <img src='location.png'/>
                <p className='text-white px-2'>254 Lillian, Holbrook</p>
                <span className='px-3 text-white'>|</span>
                <img src='email.png'/>
                <p className='text-white px-2'>info@santizex-site.com</p>
            </div>
            <div className='flex items-center text-white'>
                <a href='#facebook'>facebook - </a>
                <a href='#facebook'>behance - </a>
                <a href='#facebook'>interest</a>
            </div>
            <div className='flex items-center'>
                <span className='px-3 text-white'>|</span>
                <img src='language.png'/>
                <a href='#language' className='text-white px-2'>EN</a>
            </div> 
        </div>
    </div>
  )
}

export default TopHeader
