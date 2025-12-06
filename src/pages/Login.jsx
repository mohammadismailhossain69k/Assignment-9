import React, {  useRef, useState } from 'react';
import { Link } from 'react-router';
import { IoEye } from 'react-icons/io5';
import { IoMdEyeOff } from 'react-icons/io';
import { auth } from '../firebase.config';
import { GoogleAuthProvider, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { toast } from 'react-toastify';
const googleProvider = new GoogleAuthProvider();
const Login = () => {
  const [show,setShow] = useState(false)
  const [user,setUser] = useState(null)
  // password rest useRef 
  const emailRaf =useRef(null)

  // google signin work 
  const handleGoogleSignin = ()=>{
  signInWithPopup(auth, googleProvider)
   .then(res=> {
    console.log (res)
    //user take anbo 
    setUser(res.user)
    toast.success('Signin Successful')
  }).catch(e=> {
    console.log (e)
    toast.error(e.message)
  })
  }

  const handleSignin = (e) =>{
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    //step 1: sign in work
    console.log ('signin ontred', {email,password})

    signInWithEmailAndPassword(auth, email, password)
    .then(res=>{
      console.log (res)
      setUser(res.user)
      toast.success('Signin Successful')
    })
    .catch(e=> {
      console.log(e)
      toast.error(e.message)
    })

   
  }
  // SignOut Work
  const handleSignout=()=>{
    signOut(auth)
    .then(res=>{
      console.log(res)
     setUser(null);     
      toast.success('Signout Successful')
    })
    .catch(e=>{
      toast.error(e.message)
    })
  }

  //password reset work 
  const handleResetPassword = ()=>{
    const email = emailRaf.current.value;
   sendPasswordResetEmail(auth, email)
   .then(res=>{
    console.log(res)
    toast.success('Cheek your email to reset password')
   })
   .catch(e=>{
    toast.error(e.message)
   })
  }

  console.log(user);

  

    return (
        <div className='my-10  bg-white shadow-lg py-8'>
        <div className='flex items-center justify-center mx-auto '>

          {user? <div className='text-center space-y-3 '>
            <img src={user.photoURL || "https://vai.placeholder.com88"} className='h-20 w-20 rounded-full mx-auto'/>
            <h2 className='text-xl font-semibold'>{user.displayName}</h2>
            <p className=''>{user.email}</p>
            <button onClick={handleSignout} className='my-btn'>Sign Out</button>

          </div>: 
          <form onSubmit={handleSignin}  className="space-y-5 w-[450px] bg-[#4834d4] rounded-2xl text-white p-8">
              <h2 className="text-2xl font-semibold mb-2 text-center text-white">
                Login Your Account
              </h2>

              <div>
                <label className="block text-sm mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  ref={emailRaf}
                //   ref={emailRaf}
                  placeholder="Enter your Email"
                  className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <div className="relative">
                <label className="block text-sm mb-1">Password</label>
                <input
                  name="password"
                  type={show?'password': 'text'}
                  placeholder="••••••••"
                  className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <span onClick={()=>setShow(!show)} className='absolute right-2 top-9'>
                  {show? <IoMdEyeOff/>:<IoEye/> }
                  </span>
                  {/* forget password work */}
                <button onClick={ handleResetPassword} className='hover:underline cursor-pointer' 
              type='button'>Forget Password </button>
              <br/>
                <button type="submit" className="my-btn btn">
                Login
              </button>
             
              </div>
                
              {/* google signin work */}
               <button onClick={handleGoogleSignin}
                type="button"
                className="flex items-center justify-center gap-3 bg-white text-gray-800 px-5 py-2 rounded-lg w-full font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  alt="google"
                  className="w-5 h-5"
                />
                Continue with Google
              </button>

              <div className='flex justify-center '>
                <p>Don’t have an account?</p>
                 <Link className='text-pink-300 hover:text-white font-medium underline'  to='/signup'>
                Sign Up
                </Link>
                </div>
              </form>
    

          }
             
        </div>
        </div>
    );
};

export default Login;