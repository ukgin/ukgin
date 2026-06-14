import React from 'react';

const Contact = () => {
  return (
    <div className='pt-32 px-6 md:px-20'>
      <div className='grid md:grid-cols-2 gap-14'>
        <div>
          <h1 className='text-5xl font-bold text-yellow-400 mb-6'>Contact Us</h1>

          <p className='text-gray-300 leading-8'>
            Reach out for partnership, sponsorship and membership inquiries.
          </p>

          <div className='space-y-4 mt-8 text-gray-300'>
            <p>Email: info@ukgin.org</p>
            <p>Phone: +234 000 000 0000</p>
            <p>Location: Lagos, Nigeria</p>
          </div>
        </div>

        <div className='bg-gray-900 p-8 rounded-3xl'>
          <form className='space-y-6'>
            <input type='text' placeholder='Your Name' className='w-full bg-black p-4 rounded-xl' />
            <input type='email' placeholder='Email Address' className='w-full bg-black p-4 rounded-xl' />
            <textarea rows='5' placeholder='Message' className='w-full bg-black p-4 rounded-xl'></textarea>

            <button className='w-full bg-yellow-500 text-black font-bold py-4 rounded-xl'>
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;