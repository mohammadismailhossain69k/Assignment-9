import React from 'react';
import { useLoaderData } from 'react-router';
import AllToyCard from './AllToyCard';

const AllToy = () => {
    const data = useLoaderData();
    // console.log (data)
    return (
        <div>
          <h1 className="text-3xl font-bold text-center mb-6 bg-linear-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            Popular All Toy</h1>
            <div className='grid  grid-cols-1 md:grid-cols-2  lg:grid-cols-3 gap-5 md:gap-11 overflow-hidden '>
                {
                    data.map(toyItem=><AllToyCard key={toyItem.toyId} toyItem={toyItem}></AllToyCard> )
                }
            </div>
        </div>
    );
};

export default AllToy;