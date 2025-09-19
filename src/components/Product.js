import * as React from 'react';

export const Product = ({ product }) => {
  return (
    <div key={product.id} className='group relative'>
      <div className='min-h-80 aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-md bg-gray-200 group-hover:opacity-75 lg:aspect-none lg:h-80'>
        <img
          src={product.img}
          alt={product.title}
          className='h-full w-full object-cover object-center lg:h-full lg:w-full'
        />
      </div>
      <div className='mt-4 flex justify-between'>
        <div>
          <h3 className='text-sm text-gray-700'>{product.title}</h3>
          <p className='mt-1 text-sm text-gray-500'>Size: {product.size}</p>
          <p className='mt-1 text-sm text-gray-500'>Color: {product.color}</p>
        </div>
        <p className='text-sm font-medium text-gray-900'>
          Price: {product.price}
        </p>
      </div>
    </div>
  );
};
