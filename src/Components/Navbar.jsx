import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-gray-900 flex px-20 py-5 justify-between items-center  text-white'>
      <div className='font-bold mx-15 text-2xl  '>
        <span className='text-green-400'>&lt;</span>
        <span>Pass</span>
        <span className='text-green-400'>MAN/</span>
        <span className='text-green-400'>&gt;</span>
      </div>
      <ul >
        <li className='flex gap-30 px-5'> <a className='hover:font-bold cursor-pointer w-15' href='/'>Home</a>
          <a className='hover:font-bold cursor-pointer w-17' href='/'>About</a>
          <a className='hover:font-bold cursor-pointer w-25' href='/'>Contact Us</a>
          <a className='hover:font-bold cursor-pointer w-20' href='/'>More Info.</a></li>
      </ul>
     <div className='px-8 '> <button className='text-white  flex gap-4 justify-center w-25 items-center cursor-pointer hover:font-bold '>
        <img src="github.svg" className="w-10 invert"></img>
      GitHub</button></div>
    </nav>

  )
}

export default Navbar
