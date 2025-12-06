import React from 'react';
import Home from './Home';
import { useLoaderData } from 'react-router';
import ToyHomeCard from './ToyHomeCard';


const MainHomePage = () => {
    const toyData = useLoaderData()
    const cutData = toyData.slice(0,6)
    return (
        <div>
            <Home/>
          <div>
            <h1 className='text-3xl text-center font-semibold'>Popular Game</h1>
             <div className='grid  grid-cols-1 md:grid-cols-2  lg:grid-cols-3 gap-5 md:gap-11 overflow-hidden'>
            {
            cutData.map(toy=> <ToyHomeCard key={toy.toyId} toy={toy}></ToyHomeCard>)
           }
           </div>
            
        </div>
          </div>
    );
};

export default MainHomePage;