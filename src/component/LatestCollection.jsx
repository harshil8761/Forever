import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'
import ProductItem from './ProductItem'

const LatestCollection = () => {
    const {products} = useContext(ShopContext)
    const [latestProduct,setLatestProduct] = useState([]);

    useEffect(() => {
        setLatestProduct(products.slice(0,10))
    },[products])
  return (
    <div className='my-10'>
      <div className='text-center py-8 text-3xl'>
        <Title text1={'LATEST'} text2={'COLLECTION'} />
        <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis vel laborum cum, distinctio eius non iste at quia dolorem voluptates totam molestiae magni corporis similique, fugit commodi ad facere earum!
        </p>
      </div>

      {/* Show Product */}

      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
        {
          latestProduct.map((item,index) => (
            <ProductItem name={item.name} id={item._id} price={item.price} key={index} image={item.image} />
          ))
        }
      </div>
    </div>
  )
}

export default LatestCollection
