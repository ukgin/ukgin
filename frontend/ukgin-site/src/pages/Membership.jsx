import React from 'react';
import { Form } from 'react-router-dom';


const Membership = () => {
  return (
    <div className='pt-32 px-6 md:px-20'>
      <div className='max-w-4xl mx-auto bg-gray-900 p-10 rounded-3xl'>
        <h1 className='text-5xl font-bold text-yellow-400 text-center mb-10'>
          Membership Registration
        </h1>
              <legend>SECTION 1 APPLICANT INFORMATION </legend> 

        <form className='grid md:grid-cols-2 gap-6'>
              
          <input type='text' placeholder='Full Name' className='bg-black p-4 rounded-xl' />
           <input type='text' placeholder='Address' className='bg-black p-4 rounded-xl' />
          <input type='email' placeholder='Email Address' className='bg-black p-4 rounded-xl' />
          <input type='text' placeholder='Phone Number' className='bg-black p-4 rounded-xl' />
          <input type='text' placeholder='Country' className='bg-black p-4 rounded-xl' />
           <input type='text' placeholder='Home' className='bg-black p-4 rounded-xl' />
           <input type='text' placeholder='sex' className='bg-black p-4 rounded-xl' />
           <input type='text' placeholder='State of origin' className='bg-black p-4 rounded-xl' />
           <input type='text' placeholder='Place of birth' className='bg-black p-4 rounded-xl' />
           <input type='text' placeholder='Local government area (LGA)' className='bg-black p-4 rounded-xl' />

          <textarea
            rows='6'
            placeholder='Tell us about yourself'
            className='bg-black p-4 rounded-xl md:col-span-2'
          ></textarea>

          
         
       <legend> SECTION 2: EDUCATIONAL BACKGROUND</legend>

           <input type='text' placeholder='Highest Qualification' className='bg-black p-4 rounded-xl' />
           <input type='text' placeholder='Institution Ended' className='bg-black p-4 rounded-xl' />
           <input type='text' placeholder='Year of Graduation' className='bg-black p-4 rounded-xl' /> 

          <br></br>

           <legend> SECTION 3:Profession Background</legend>

           <input type='text' placeholder='Profession' className='bg-black p-4 rounded-xl' />
           <input type='text' placeholder='Current Job Title' className='bg-black p-4 rounded-xl' />
          <input type='text' placeholder='Current Employee' className='bg-black p-4 rounded-xl' />
          <input type='text' placeholder='Job Experience (list previous work experience) ' className='bg-black p-4 rounded-xl' />

          <button className='bg-yellow-500 hover:bg-yellow-400 text-black py-4 rounded-xl font-bold md:col-span-2 transition'>
            Submit Form
          </button>
          
        </form>
      </div>
    </div>
  );
}

export default Membership;