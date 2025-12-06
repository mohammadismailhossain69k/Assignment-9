import React from 'react';
import { FaFacebook, FaPhoneAlt } from 'react-icons/fa';
import { ImGithub } from 'react-icons/im';
import { IoLogoYoutube } from 'react-icons/io5';
import { Link } from 'react-router';

const Contact = () => {
    return (
        <div className='shadow-2xl mt-10 '>
            <h1 className='text-5xl font-extrabold text-blue-500 text-center'>Contact Us</h1>
            <div className=' grid justify-center gap-10 grid-cols-2 items-center mt-6 px-15 py-5 '>
            <div className=' flex gap-4'>
               
                <Link to='https://www.youtube.com'><span className='text-5xl text-red-500'><IoLogoYoutube/></span></Link>
                <Link to='https://web.facebook.com/md.sabbir.926093'><span className='text-5xl text-blue-600 '><FaFacebook/></span></Link>
                <Link to='https://github.com/mohammadismailhossain69k'><span className='text-5xl text-black '><ImGithub /></span></Link>
            </div>
            <div className='space-y-3'>
                <h1 className='text-2xl text-blue-500 border-b border-gray-500 font-bold'>Personal Information</h1>
                <h3>Email:programmarSabbir@gmail.com</h3>
                 <p className=' text-blue-500 text-[22px] flex gap-2 items-center'><FaPhoneAlt 
                className=''/>01619408991</p>
                <h2 className='tex-2xl text=[35px] font-semibold'>Name: Mohammad <span className='text-blue-500 text-2xl'>Ismail</span> Hossain</h2>
        </div>
        </div>
        </div>
    );
};

export default Contact;