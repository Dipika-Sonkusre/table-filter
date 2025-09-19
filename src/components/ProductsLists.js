import React, { useState } from 'react';
import { Filter } from './Filter';
import { Product } from './Product';

const products = [
  {
    id: '1',
    img: require('../assets/blackTshirt.jpg'),
    title: 'Men Tshirt',
    color: 'black',
    size: 'S',
    category: 'man',
    price: '100',
  },
  {
    id: '2',
    img: require('../assets/blackTshirt2.jpg'),
    title: 'Woman Tshirt',
    color: 'black',
    size: 'M',
    category: 'woman',
    price: '200',
  },
  {
    id: '3',
    img: require('../assets/whiteTshirt.jpeg'),
    title: 'Men Tshirt',
    color: 'white',
    size: 'L',
    category: 'man',
    price: '150',
  },
  {
    id: '4',
    img: require('../assets/redTshirt.jpg'),
    title: 'Men Tshirt',
    color: 'red',
    size: 'XL',
    category: 'man',
    price: '300',
  },
];

const filters = [
  {
    id: 'color',
    name: 'Color',
    options: [
      {
        label: 'White',
        value: 'white',
      },
      {
        label: 'Black',
        value: 'black',
      },
      {
        label: 'Red',
        value: 'red',
      },
    ],
  },
  {
    id: 'category',
    name: 'Category',
    options: [
      {
        label: 'Man',
        value: 'man',
      },
      {
        label: 'Woman',
        value: 'woman',
      },
    ],
  },
  {
    id: 'size',
    name: 'Size',
    options: [
      {
        label: 'S',
        value: 'S',
      },
      {
        label: 'M',
        value: 'M',
      },
      {
        label: 'L',
        value: 'L',
      },
      {
        label: 'XL',
        value: 'XL',
      },
    ],
  },
];

export const ProductsLists = () => {
  const [filteredProducts, setFilteredProducts] = useState(products);

  const [activeFilters, setActiveFilters] = useState([
    { type: 'color', options: [] },
    { type: 'category', options: [] },
    { type: 'size', options: [] },
  ]);

  const onUpdateFilter = () => {
    const updatedFilterProducts = products
      .filter((product) => {
        let options = activeFilters.find((af) => af.type === 'color').options;
        if (options.length === 0) {
          return true;
        }
        return options.includes(product.color.toLowerCase());
      })
      .filter((product) => {
        let options = activeFilters.find(
          (af) => af.type === 'category'
        ).options;

        if (options.length === 0) {
          return true;
        }
        return options.includes(product.category.toLowerCase());
      })
      .filter((product) => {
        let options = activeFilters.find((af) => af.type === 'size').options;

        if (options.length === 0) {
          return true;
        }
        return options.includes(product.size);
      });

    setFilteredProducts(updatedFilterProducts);
  };

  const onReset = () => {
    setActiveFilters([
      { type: 'color', options: [] },
      { type: 'category', options: [] },
      { type: 'sizes', options: [] },
    ]);
    setFilteredProducts(products);
  };

  return (
    <div className='bg-white'>
      <div>
        <main className='mx-auto max-w-2xl py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8'>
          <div className='border-b border-gray-200 pb-10'>
            <h1 className='text-4xl font-bold tracking-tight text-gray-900'>
              New Arrivals
            </h1>
            <p className='mt-4 text-base text-gray-500'>
              Checkout out the latest release of Basic Tees, new and improved
              with four openings!
            </p>
          </div>

          <div className='pt-12 lg:grid lg:grid-cols-3 lg:gap-x-8 xl:grid-cols-4'>
            <aside>
              <h2 className='sr-only'>Filters</h2>

              <div className='hidden lg:block'>
                <div
                  className=' flex items-center justify-end cursor-pointer hover:text-gray-600'
                  onClick={onReset}
                >
                  Reset
                </div>
                <form className='space-y-10 divide-y divide-gray-200'>
                  {filters.map((section) => (
                    <Filter
                      key={section.id}
                      filterItem={section}
                      activeFilters={activeFilters}
                      setActiveFilters={setActiveFilters}
                      activeFilterOptions={
                        activeFilters.find((af) => af.type === section.id)
                          .options
                      }
                      onUpdateFilter={onUpdateFilter}
                    />
                  ))}
                </form>
              </div>
            </aside>

            {/* Product grid */}
            <div className='lg:col-span-2 lg:mt-0 xl:col-span-3'>
              <div className='mx-auto max-w-2x px-4 sm:px-6 lg:max-w-7xl lg:px-8'>
                <h2 className='text-2xl font-bold tracking-tight text-gray-900 pb-4'>
                  Customers also purchased
                </h2>
                {filteredProducts.length === 0 && (
                  <div className='text-center w-full text-4xl font-normal tracking-tight text-gray-900'>
                    Sorry no products available
                  </div>
                )}
                <div className=' w-full grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8'>
                  {filteredProducts.length > 0 &&
                    filteredProducts.map((product) => (
                      <Product key={product.id} product={product} />
                    ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
