import React, { useState } from 'react'
import  {appleImg, bagImg, searchImg } from '../utils/index'
import { navLists } from '../constants'
import { FiMenu } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";



export const Navbar = () => {

 const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className='w-full py-5 sm:px-10 px-5 flex justify-center items-center'>
      <nav className='flex w-full screen-max-width'>
        <img src={appleImg} alt="Apple" width={14} height={18} />
        <div className='flex flex-1 justify-evenly max-sm:hidden'>
          {navLists.map((nav)=>
          (
<div key={nav} className='px-5 text-sm hover:text-white cursor-pointer transition-all text-gray-500 '>
  {nav}
</div>
          ))}
        </div>
        
        <div className='flex items-baseline gap-7 max-sm:justify-end max-sm:flex-1 '>
          <img src={searchImg} alt="search" width={18} height={18} />
          <img src={bagImg} alt="bag" width={18} height={18} />
           {/* <FiMenu className=' md:hidden max-w-sm' /> */}

           <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className='sm:hidden p-2 hover:bg-gray-800/30 rounded-md transition-all'
          >
            {isMenuOpen ? (
              <RxCross2 className='text-white text-xl' />
            ) : (
              <FiMenu className='text-white text-xl' />
            )}
          </button>
        </div>
       
      </nav>

 {/* Mobile Dropdown Menu */}
      <div className={`
        absolute top-full left-0 w-full bg-black/95 backdrop-blur-lg 
        overflow-hidden transition-all duration-300 ease-in-out z-50
        ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
        sm:hidden
      `}>
        <div className='container mx-auto px-5 py-6'>
          
          {/* Your Nav Content */}
          <div className='flex flex-col space-y-5'>
            {navLists.map((nav) => (
              <div 
                key={nav}
                className='py-4 px-4 text-white hover:bg-gray-800/50 rounded-lg cursor-pointer 
                           transition-all text-base font-light border-b border-gray-800 last:border-b-0'
                onClick={() => setIsMenuOpen(false)}
              >
                {nav}
              </div>
            ))}
          </div>
          </div>
          </div>

    </header>
  )
}