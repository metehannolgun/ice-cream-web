import React from 'react'
import { FaArrowRight } from "react-icons/fa";
import { CiMenuFries } from "react-icons/ci"

const Nav = () => {
  return (
   <div className='h-[80px] flex justify-between items-center px-[12%] py-[0] relative '>
        <div className="flex items-center justify-center">
            <span className='text-2xl text-red-600 font-medium cursor-pointer'>ICEPARLOR</span>
        </div>
        <div>
            <ul className='w-full flex gap-[15px] justify-center'>
                <li><a href='#'>Home</a></li>
                <li><a href='#'>Category</a></li>
                <li><a href='#'>Popular</a></li>
                <li><a href='#'>Shop</a></li>
                <li><a href='#'>Testimonials</a></li>
                <li><a href='#'>Contact</a></li>
            </ul>
        </div>
        <div>
            <button className='flex items-center gap-1'>Shop Now<FaArrowRight /> <CiMenuFries /> </button> 
        </div>
   </div>
  )
}

export default Nav