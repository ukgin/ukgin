import React from 'react';

 const About = () => {
  return (
    <div className='pt-32 px-6 md:px-20'>
      <h1 className='text-5xl font-bold text-yellow-400 mb-10'>About UKGIN</h1>

      <div className='grid md:grid-cols-2 gap-14 items-center'>
        <img
          src='https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1932&auto=format&fit=crop'
          className='rounded-3xl shadow-2xl'
        />

        <div>
          <p className='text-lg text-gray-300 leading-8'>
            UNITED KINGDOM OF GREAT IGBO NATION (UKGIN) is an Igbo cultural
            organization dedicated to uniting Ndi Igbo around the world.
          </p>

          <div className='grid grid-cols-2 gap-5 mt-10'>
            <div className='bg-gray-900 p-6 rounded-2xl'>
              <h2 className='text-3xl font-bold text-yellow-400'>500+</h2>
              <p className='text-gray-400'>Members Worldwide</p>
            </div>

            <div className='bg-gray-900 p-6 rounded-2xl'>
              <h2 className='text-3xl font-bold text-yellow-400'>20+</h2>
              <p className='text-gray-400'>Empowerment Programs</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


export default About;

