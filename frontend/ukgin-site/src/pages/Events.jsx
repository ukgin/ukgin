import React from 'react';

const Events = () => {
  return (
    <div className='pt-32 px-6 md:px-20'>
      <h1 className='text-5xl font-bold text-yellow-400 mb-14 text-center'>
        Upcoming Events
      </h1>

      <div className='grid md:grid-cols-3 gap-8'>
        {['Igbo Carnival', 'Youth Bootcamp', 'Business Summit'].map((event, index) => (
          <div key={index} className='bg-gray-900 p-8 rounded-3xl hover:-translate-y-2 transition'>
            <h2 className='text-2xl font-bold text-yellow-400 mb-4'>{event}</h2>
            <p className='text-gray-300 leading-7'>
              Join UKGIN in impactful empowerment and networking activities.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Events;

