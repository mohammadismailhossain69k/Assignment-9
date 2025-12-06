import { Star } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router';

const AllToyCard = ({toyItem}) => {
      const {pictureURL,toyName,description,sellerName,rating,toyId} = toyItem;
      // console.log (toyItem)

    return (
        <div className="card bg-base-100  shadow-sm ">
  <figure>
    <img
      src={pictureURL} className='p-3 max-w-[400px] h-[250px]  object-cover'
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{toyName}</h2>

    <div className="flex justify-between items-center gap-30">
  <button className="btn ">{sellerName}</button>
  <p className="flex items-center  gap-1">
    <Star className="w-4 h-4 text-yellow-500"/> {rating}
  </p>
</div>

    <p className='text-gray-500'>{description}</p>
    <div className="card-actions ">
        {/* to={`/detailsPage/${toyId}`} */}
      <Link  to={`/detailsPage/${toyId}`} className="btn btn-primary w-full">View More</Link>
    </div>
  </div>
</div>
    );
};

export default AllToyCard;