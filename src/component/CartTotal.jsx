import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'

const CartTotal = () => {
    const {getTotalCart,delFee} = useContext(ShopContext)
  return (
    <div className='w-full'>
      <div className='text-2xl'>
        <Title text1={'CART'} text2={'TOTALS'} />
      </div>
      <div className='flex flex-col gap-2 mt-2 text-sm'>
        <div className='flex justify-between'>
            <p>SubTotal</p>
            <p> {getTotalCart()}.00 </p>
        </div>
        <hr />
        <div className='flex justify-between'>
            <p>Shipping Fee</p>
            <p> {delFee} </p>
        </div>
        <hr />
        <div className='flex justify-between'>
            <p>Total</p>
            <p> {getTotalCart() === 0 ? 0 : getTotalCart() + delFee} </p>
        </div> 
      </div>
    </div>
  )
}

export default CartTotal
