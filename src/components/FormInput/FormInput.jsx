import React from 'react'

const FormInput = ({ 
  name, 
  type = 'text', 
  value, 
  onChange, 
  placeholder, 
  required = false 
}) => {
  return (
    <div className="flex flex-col w-full">
      <input 
        type={type} 
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder} 
        required={required}
        className="w-full bg-[#1C242B] border border-gray-800 focus:border-[#F66F55]/50 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition-all duration-200"
      />
    </div>
  );
};
export default FormInput