import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <header className='flex p-2 bg-white'>
        <Link className='justify-start' href='/'>
            <Image 
                alt='techadem logo'
                src='/images/logo.webp'
                width={40}
                height={30}
            />
        </Link>
        <Link className='p-3 text-white rounded-lg ms-auto bg-techadem-primary' href='#'>
            Get Started
        </Link>
    </header>
  )
}

export default Navbar