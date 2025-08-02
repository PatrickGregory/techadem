'use client';
import { useTypewriter, Cursor } from 'react-simple-typewriter';
import CarouselDemo from '@/components/Carousel'
import Hero from '@/components/Hero'
import Video from '@/components/Video'
import Link from 'next/link'
import React from 'react'

const Home = () => {
  const [text] = useTypewriter({
    words: [
      'At'
    ],
    loop: 0,
    typeSpeed: 70,
    deleteSpeed: 50,
    delaySpeed: 3000,
  });
  const [techadem] = useTypewriter({
    words: [
      'Techadem'
    ],
    loop: 0,
    typeSpeed: 70,
    deleteSpeed: 50,
    delaySpeed: 3000,
  });
  const [service] = useTypewriter({
    words: [
      ' we give clear training'
    ],
    loop: 0,
    typeSpeed: 70,
    deleteSpeed: 50,
    delaySpeed: 3000,
  });
  const [wedo] = useTypewriter({
    words: [
      ' on how to use these tools'
    ],
    loop: 0,
    typeSpeed: 70,
    deleteSpeed: 50,
    delaySpeed: 3000,
  });
  const [final] = useTypewriter({
    words: [
      ' effectively and more.'
    ],
    loop: 0,
    typeSpeed: 70,
    deleteSpeed: 50,
    delaySpeed: 3000,
  });
  return (
    <div>
      <Hero />
      <CarouselDemo />
      <div className="my-7 flex max-md:flex-col gap-2">
        <div className='min-lg:w-1/2 p-4'>
          <div className="min-lg:py-15">
            <span className='text-[#3C3C3C] text-center font-bold text-3xl'>{text} <span className='text-techadem-primary'>{techadem}</span>{service}{wedo}{final}</span>
            <p className="text-xl text-center">Still not convinced ? contact for further enquiry</p>
            <Link href='#' className='bg-techadem-primary mx-auto p-4 rounded-xl mt-9 block w-[120px] text-white font-bold'>Contact Us</Link>
          </div>
        </div>
        <Video />
      </div>
    </div>
  )
}

export default Home
