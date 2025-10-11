import React from 'react';

const Contact = () => {


  return (
   <section className="px-12 md:px-20 py-24 bg-gray-100 text-center">
   
  <h2 className="text-4xl font-bold mb-5">Contact Us</h2>
  <hr className="bg-black" />
  <p className="text-gray-600 text-lg mb-8">Your contact text here.</p>
  <form className="max-w-md mx-auto flex flex-col gap-4">
    <input type="text" placeholder="Name" className="p-4 rounded-lg border border-gray-300" />
    <input type="email" placeholder="Email" className="p-4 rounded-lg border border-gray-300" />
    <textarea placeholder="Message" className="p-4 rounded-lg border border-gray-300"></textarea>
    <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:-translate-y-1 hover:shadow-md transition-transform">
      Submit
    </button>
  </form>
</section>


  );
};

export default Contact;
