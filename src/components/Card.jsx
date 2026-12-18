import React, { useContext } from 'react'
import { CartContext } from '../context/ChangeCart';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import { FiStar } from 'react-icons/fi';
import ProductBadges from './ProductBadges';

function Card({
    id,
    productImg,
    productName,
    productDescription,
    price,
    discount,
    isPopular,
    isSpicy,
    isVegetarian,
    rating,
    weight,
    calories,
    addToCart,
    increase,
    decrease,
    onSelect
}) {

    const { cart } = useContext(CartContext);

  return (
      <div key={id} onClick={onSelect} className='bg-white flex gap-4 rounded-lg shrink-0 max-w-125 w-full min-h-52 border border-gray-300 p-4 mb-7 cursor-pointer hover:border-[#FF7010]/60 transition-colors'>
          <div className='relative w-28 h-28 lg:w-36 lg:h-36 shrink-0 self-center'>
              {discount > 0 && (
                  <span className='absolute top-1 left-1 z-1 px-2 py-0.5 text-[10px] font-bold rounded-full bg-amber-400 text-gray-900'>
                      -{discount}%
                  </span>
              )}
              <LazyLoadImage
                  src={productImg}
                  alt={productName}
                  effect="blur"
                  wrapperClassName="w-full h-full block"
                  className='w-full h-full object-contain rounded-md'
              />
          </div>
          <div className='flex flex-col justify-between w-full min-w-0 gap-2'>
              <div className='space-y-1.5'>
                  <div className='flex items-center justify-between gap-2'>
                      <ProductBadges
                          compact
                          isPopular={isPopular}
                          isSpicy={isSpicy}
                          isVegetarian={isVegetarian}
                      />
                      {rating && (
                          <span className='inline-flex items-center gap-1 text-xs font-semibold text-amber-500 shrink-0'>
                              <FiStar className='fill-amber-400 text-amber-400' />
                              {rating}
                          </span>
                      )}
                  </div>
                  <h3 className='text-lg font-semibold w-full line-clamp-1'>{productName}</h3>
                  {productDescription && (
                      <p className='text-xs text-gray-500 line-clamp-2'>{productDescription}</p>
                  )}
                  {(weight || calories) && (
                      <p className='text-[11px] text-gray-400'>
                          {[weight && `${weight} г`, calories && `${calories} ккал`].filter(Boolean).join(' • ')}
                      </p>
                  )}
              </div>
              <div className='flex items-center justify-between gap-2 pt-1'>
                  <p className='text-[#FF7010] text-lg whitespace-nowrap font-bold'>{price} ₽</p>
                  <div onClick={(e) => e.stopPropagation()}>
                      {
                          cart.find((el) => el.id === id) ?
                              (<div className='flex border-[#FF7010] rounded-md'>
                                  <button onClick={() => decrease(id)} className='bg-[#FF7010] cursor-pointer text-white w-8 h-10 rounded rounded-r-none'>
                                      -
                                  </button>
                                  <span className='bg-[#ffffff] cursor-pointer text-[#FF7010] border w-8 h-10 flex items-center justify-center'>
                                      {cart.find((el) => el.id === id).qty}
                                  </span>
                                  <button onClick={() => increase(id)} className='bg-[#FF7010] cursor-pointer text-white w-8 h-10 rounded rounded-l-none'>
                                      +
                                  </button>
                              </div>)
                              :
                              (<button onClick={() => addToCart()} className='bg-[#FF7010] cursor-pointer text-white px-3.5 h-10 rounded text-sm font-medium'>Add to Cart</button>)
                      }
                  </div>
              </div>
          </div>
      </div>
  )
}

export default Card