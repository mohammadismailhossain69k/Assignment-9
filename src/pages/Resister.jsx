import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react';
import { NavLink } from 'react-router';
import { auth } from '../firebase.config';
import { toast } from 'react-toastify';
import { IoEye } from 'react-icons/io5';
import { IoMdEyeOff } from 'react-icons/io';

const Resister = () => {
  const [show, setShow] = useState(false)

    const handleSignup = (e)=>{
      e.preventDefault()
       const displayName = e.target.name.value;
      const photoURL = e.target.photo.value;
      const email = e.target.email.value;
      const password = e.target.password.value;

    //password work 
    const regExp = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

    if (!regExp.test(password)) { 
  toast.error('Password must be at least 8 characters long, contain one lowercase letter, one uppercase letter, one number, and one special character');
  return;
  }

   // signup work 
      //auth ta pabe firebase component teke
      createUserWithEmailAndPassword(auth ,email ,password)
      .then((res)=>{
        console.log (res)
        toast.success('Signup successful')

      }).catch((e)=> {
        console.log (e)
        console.log(e.code);
        
    if (e.code === "auth/email-already-in-use") {
      toast.error("This email is already in use!");
    } 
    else if (e.code === "auth/invalid-email") {
      toast.error("Invalid email address!");
    } 
    else if (e.code === "auth/operation-not-allowed") {
      toast.error("Signup is disabled! Enable Email/Password in Firebase.");
    } 
    else if (e.code === "auth/weak-password") {
      toast.error("Password must be at least 6 characters!");
    } 
    else if (e.code === "auth/missing-email") {
      toast.error("Email is required!");
    } 
    else if (e.code === "auth/missing-password") {
      toast.error("Password is required!");
    } 
    else if (e.code === "auth/network-request-failed") {
      toast.error("Network error! Check your internet.");
    } 
    else if (e.code === "auth/too-many-requests") {
      toast.error("Too many attempts! Try again later.");
    } 
    else {
      toast.error("Something went wrong!");
    }

      
  })
}

    return (
        <div className='my-10 bg-white shadow-lg p-7'>
              <div className=' flex items-center justify-center mx-auto '>
          <form onSubmit={handleSignup}  className="space-y-4 w-[450px]  p-8 bg-[#4834d4] rounded-2xl text-white">
            <h1 className='text-center text-2xl font-bold text-white'>Register Your Account</h1>
              <div>
                <label className="block text-sm font-medium mb-1"> Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400 required"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Photo</label>
                <input
                  type="text"
                  name="photo"
                  placeholder="Your photo URL here"
                  className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400 required"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400 required"
                />
              </div>

              <div className="relative">
                <label className="block text-sm font-medium mb-1">
                  Password
                </label>
                <input
                  type={show ?'password': 'text'}
                  name="password"
                //   type={show? 'text': 'password'}
                  placeholder="••••••••"
                  className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400"/>
                  <span onClick={()=> setShow(!show)} className='absolute right-2 top-9 cursor-pointer'>{show ?<IoEye/> : <IoMdEyeOff/>}</span>

              </div>

              {/* button */}

              <button type="submit" className="my-btn ">
                Sign Up
              </button>

              <div className="text-center">
                {/* <p className="text-sm text-white/80"> */}
                Already have an account?{" "}
                <NavLink
                  to="/login"
                  className="text-pink-300 hover:text-white font-medium underline"
                >
                  Sign in
                </NavLink>
                {/* </p> */}
              </div>
            </form>  
        </div>
        </div>
      
    );
};

export default Resister;