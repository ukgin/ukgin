import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import pics from '../assets/pics.jpg'

const Home = () => {
  return (
    <div>
      <section
        className='h-screen bg-cover bg-center relative flex items-center justify-center text-center px-6'
        style={{
          backgroundImage:
         "URL('https://res.cloudinary.com/dtxdhkaqs/image/upload/v1779099458/men_women_with_ishiagu_w24uj4.png')",
        }}
      >
        <div className='absolute inset-0 bg-black/70'></div>

        <div className='relative z-10 max-w-5xl animate-pulse'>
          <h1 className='text-5xl md:text-7xl font-extrabold leading-tight'>
            UNITED KINGDOM OF GREAT IGBO NATION
          </h1>

          <p className='mt-6 text-lg md:text-xl text-gray-200 leading-8'>
            Bringing Ndi Igbo together globally through culture, empowerment,
            youth development and economic transformation.
          </p>

          <div className='mt-10 flex flex-wrap gap-4 justify-center'>
            <Link
              to='/membership'
              className='bg-yellow-500 hover:bg-yellow-400 text-black px-8 py-4 rounded-full font-bold transition'
            >
              Become a Member
            </Link>

            <Link
              to='/donation'
              className='border border-white hover:bg-white hover:text-black px-8 py-4 rounded-full transition'
            >
              Donate Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;