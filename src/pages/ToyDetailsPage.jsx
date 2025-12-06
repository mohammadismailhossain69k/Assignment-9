import React from 'react';
import { Link, useLoaderData, useParams } from 'react-router';
import { FiDownload } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';
const ToyDetailsPage = () => {
    const {id} = useParams();
    const covertNum = parseInt(id);
    // console.log ( typeof covertNum)
    const data = useLoaderData();
    // console.log (data);
      const singleDataApp = data.find((app) => app.toyId === covertNum );
    console.log (singleDataApp)

    const {toyName, rating, description, pictureURL} = singleDataApp;
    return (

    <div>
  <div className="py-10 w-11/12 mx-auto bg-gray-300 p-18 mt-20">
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 items-center">
      
     <div className="flex items-center gap-7">
  <img className="h-[200px] w-[200px] rounded-2xl" src={pictureURL} alt="" />

  <div>
    <h2 className="text-2xl font-semibold">{toyName}</h2>
    <p className="text-gray-400">
      Developed by <span className="text-blue-500">Ismail Hossain</span>
    </p>
    <p className='text-[18px] flex items-center font-semibold'>Rating:<span className='text-red-500 ml-2'><FaStar/></span> {rating}</p>
    <p className='mt-1 text-gray-500'><span className='text-[22px] font-bold text-black'>Description:</span> {description}</p>
  </div>
</div>


      {/* button */}
      <div className="flex lg:justify-end">
        <Link to='https://apps.microsoft.com/apps?hl=en-US&gl=BD' className="btn bg-green-500 btn-primary p-8 flex items-center gap-2">
          Free Download <FiDownload size={20} />
        </Link>
      </div>

    </div>
  </div>
</div>


    );
};

export default ToyDetailsPage;