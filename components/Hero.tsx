import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Hero = () => {
  return (
    <div className='flex max-md:flex-col gap-6 p-10'>
        <section className='p-4 max-md:w-full w-6/8'>
            <h2 className='text-techadem-primary p-2 text-4xl font-semibold'>Learn about Data, Earn as Data Analyst</h2>
            <p className='text-xl p-3'>Embark on a short, but productive journey with the new <span className='text-techadem-primary'>Techadem</span> co-hort and become a professional in 4 months</p>
            <div className="flex gap-8">
                <Link href='/'>
                    <button className='bg-techadem-primary p-3 rounded-lg text-white'>Get Started</button>
                </Link>
                <Link href='#video'>
                    <button className='border-primary p-3 rounded-lg'>What's Data Analysis?</button>
                </Link>
            </div>
        </section>
        <Image src='/images/hero.png' width={500} height={600} alt='hero' />
    </div>
  )
}

export default Hero