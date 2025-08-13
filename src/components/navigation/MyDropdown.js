import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import returnListImage from './image/returnList.png';
import servicingImage from './image/servicing.png'
const MyDropdown = ({isOpen}) => {
  
  return (
    <div style={{width:'290px'}} className={`z-10 absolute top-9 p-2 bg-[#FFFFFF] divide-y divide-[#FFFFFF] rounded-[12px] shadow  ${isOpen || 'left-20'}`}>
    <ul className="p-7 text-sm text-gray-900 text-[24px] ">
    
     <Link to="">
      <li className="block px-4 py-2  text-gray-900 hover:bg-gray-100   ">
      <img className='mr-3' src={returnListImage} alt="" />
     <span className='text-black'> Return List</span>
    
    </li>
    
    </Link>
    <hr/>
      <Link to="/purchase-return">
      <li   className="block px-4 py-2  text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white">
      <img className='mr-3' src={servicingImage} alt="" />
      <span className='text-black'>Servicing</span>
     
      </li>
     
      </Link>
     
    </ul>
   
  </div>
  );
};

export default MyDropdown;
