import Link from 'next/link'
import React from 'react'
import { FaEnvelope } from 'react-icons/fa'
import {FaFacebookF, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6'

const Footer = () => {
    return (
        <footer className='flex items-center mx-auto max-md:flex-col  px-5 py-4 bg-techadem-primary text-white'>
            <section>
                <p className='text-center mb-3 text-2xl'>Socials</p>
                <div className="flex gap-4 text-xl">
                    <Link href='https://www.facebook.com/share/18xA9PNqLU/'><FaFacebookF /></Link>
                    <Link href='https://www.linkedin.com/company/techadem/posts/?feedView=all'><FaLinkedinIn /></Link>
                    <Link href='https://x.com/techadem__'><FaXTwitter /></Link>
                    <a href='mailto:mytechadem@gmail.com'><FaEnvelope /></a>
                </div>
            </section>
            <section className='ms-auto'>
                <p className="text-center md:text-end">&copy;{new Date().getFullYear()} Techadem. All rights reserved</p>
            </section>
        </footer>
    )
}

export default Footer