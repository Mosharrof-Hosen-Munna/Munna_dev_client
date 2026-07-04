import React, { useState } from 'react'
import FormInput from '../../../components/FormInput/FormInput';

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    emailAddress: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form Submitted:', formData);
  };

  return (
    <section className="w-full bg-[#0E1317] text-white py-16 md:py-24 px-6 lg:px-16 font-sans flex items-center justify-center">
      {/* Container Box with subtle gradient background matching the reference container */}
      <div className="max-w-7xl w-full bg-linear-to-b from-[#141A1F] to-[#11161B] rounded-3xl border border-gray-800/40 p-8 md:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center shadow-2xl">
        
        {/* LEFT COLUMN: Text Copy & Info Contact Channels */}
        <div className="lg:col-span-5 space-y-6 md:space-y-8">
          
          {/* Badge indicator */}
          <div className="inline-flex items-center space-x-2 bg-[#1A2127] border border-gray-800 px-3 py-1.5 rounded-full text-lg text-gray-300">
            <span className="text-[#F66F55]">✦</span>
            <span>Contact Me</span>
          </div>

          {/* Heading and Paragraph */}
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
              Bring your vision to reality
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-light max-w-md">
              Looking for a full-stack developer who can handle both complex backend architecture and seamless frontend realities? I’d love to collaborate. Drop me a message below, and let's make it happen.
            </p>
          </div>

          {/* Horizontal separator matching image layout */}
          <div className="w-full h-px bg-gray-800/60 pt-2"></div>

          {/* Contact Methods row */}
          <div className="flex flex-wrap gap-6 pt-2">
            
            {/* Phone Info */}
            <div className="flex items-center space-x-3 min-w-50">
              <div className="w-10 h-10 rounded-full bg-[#F66F55] flex items-center justify-center text-[#11161B]">
                <svg className="w-5 h-5 stroke-current fill-none" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.387a12.035 12.035 0 01-7.147-7.147c-.155-.441.011-.928.387-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.75z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium tracking-wide uppercase">Phone Number</p>
                <p className="text-sm font-semibold text-white mt-0.5">+88 01986-116253</p>
              </div>
            </div>

            {/* Address Info */}
            <div className="flex items-center space-x-3 min-w-50">
              <div className="w-10 h-10 rounded-full bg-[#F66F55] flex items-center justify-center text-[#11161B]">
                <svg className="w-5 h-5 fill-none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25s-7.5-4.108-7.5-11.25a7.5 7.5 0 1115 0z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium tracking-wide uppercase">My Address</p>
                <p className="text-sm font-semibold text-white mt-0.5">Dhaka, Bangladesh</p>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT COLUMN: Dedicated Dynamic Input Form Card */}
        <div className="lg:col-span-7 bg-[#151C22] rounded-2xl border border-gray-800/50 p-6 sm:p-8 lg:p-10 shadow-xl">
          <h3 className="text-2xl font-bold text-white mb-6">Get in Touch</h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Row 1: First Name & Last Name using Reusable FormInput */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormInput 
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="First Name*" 
                required
              />
              <FormInput 
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Last Name*" 
                required
              />
            </div>

            {/* Row 2: Phone & Email using Reusable FormInput */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormInput
                type="tel" 
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="Phone Number*" 
                required
              />
              <FormInput 
                type="email" 
                name="emailAddress"
                value={formData.emailAddress}
                onChange={handleChange}
                placeholder="Email Address*" 
                required
              />
            </div>

            {/* Row 3: Message Textarea */}
            <div className="flex flex-col">
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4" 
                placeholder="Any Message..."
                className="w-full bg-[#1C242B] border border-gray-800 focus:border-[#F66F55]/50 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition-all duration-200 resize-none"
              ></textarea>
            </div>

            {/* Submit Action Block */}
            <div className="pt-2">
              <button 
                type="submit" 
                className="inline-flex items-center space-x-2 bg-[#F66F55] hover:bg-[#e05b41] active:scale-95 text-white font-semibold text-sm pl-6 pr-2 py-2 rounded-lg transition-all duration-200 shadow-md shadow-[#F66F55]/10"
              >
                <span>Submit Message</span>
                <div className="w-8 h-8 rounded-md bg-white/10 flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
            </div>

          </form>

        </div>

      </div>
    </section>
  );
};

export default Contact;