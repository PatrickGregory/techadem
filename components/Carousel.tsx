'use client';
import { useTypewriter, Cursor } from 'react-simple-typewriter';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import Link from 'next/link';

export default function Carousel() {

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
        ' we ensure our co-hort members'
      ],
      loop: 0,
      typeSpeed: 70,
      deleteSpeed: 50,
      delaySpeed: 3000,
    });
    const [wedo] = useTypewriter({
      words: [
        'get the best of the most current skillset training,'
      ],
      loop: 0,
      typeSpeed: 70,
      deleteSpeed: 50,
      delaySpeed: 3000,
    });
    const [final] = useTypewriter({
      words: [
        ' alongside internship oppurtunity'
      ],
      loop: 0,
      typeSpeed: 70,
      deleteSpeed: 50,
      delaySpeed: 3000,
    });
  return (
    <div className="flex h-[60vh] max-md:flex-col-reverse">
      <div className='min-lg:w-1/2'>
        <Swiper
          modules={[Autoplay,]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 6000 }}
        >
          <SwiperSlide className='flex'>
            <div className="bg-techadem-primary p-3 w-[400px] mx-auto text-center rounded-xl">
              <h2 className='text-[#3C3C3C] font-bold text-4xl'>Did you know?</h2>
              <p className="text-white text-xl p-3">The overall average salary for an entry-level 2025, according to research, is approximately $61,573 per year.</p>
            </div>
          </SwiperSlide>
          <SwiperSlide className='flex'>
            <div className="bg-techadem-primary p-3 w-[400px] mx-auto text-center rounded-xl">
              <h2 className='text-[#3C3C3C] font-bold text-4xl'>Did you know?</h2>
              <p className="text-white text-xl p-3">Data analysts are in demand across industries like tech, finance, and healthcare, with job postings growing by 29% annually.</p>
            </div>
          </SwiperSlide>
          <SwiperSlide className='flex'>
            <div className="bg-techadem-primary p-3 w-[400px] mx-auto text-center rounded-xl">
              <h2 className='text-[#3C3C3C] font-bold text-4xl'>Did you know?</h2>
              <p className="text-white text-xl p-3">No advanced degree is required to learn data analysis through <Link href='#' className='text-blue-500'>techadem </Link> in 4 months and start a rewarding career.</p>
            </div>
          </SwiperSlide>
          <SwiperSlide className='flex'>
            <div className="bg-techadem-primary p-3 w-[400px] mx-auto text-center rounded-xl">
              <h2 className='text-[#3C3C3C] font-bold text-4xl'>Did you know?</h2>
              <p className="text-white text-xl p-3">The global data analytics market is projected to grow to $655 billion by 2029, ensuring long-term job security</p>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
      <div className='min-lg:w-1/2'>
        <h2 className='text-[#3C3C3C] text-3xl font-bold text-center'>{text} <span className='text-techadem-primary'>{techadem}</span> {service} {wedo} {final}</h2>
      </div>
    </div>
  );
}