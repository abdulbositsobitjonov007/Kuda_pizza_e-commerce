import React, { memo, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { LanguagesContext } from '../context/ChangeLang';
import { CartContext } from '../context/ChangeCart';
import { AuthContext } from '../context/AuthContext';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import { Link } from 'react-router-dom';
import { FiSearch, FiX } from 'react-icons/fi';
import ProductModal from './ProductModal';
import AuthModal from './AuthModal';

function Header() {

const { setLanguage, currLanguage } = useContext(LanguagesContext);
const { cart, products = [], searchQuery, setSearchQuery, addToCart, increase, decrease } = useContext(CartContext);
const { user, openAuthModal } = useContext(AuthContext);
const [isSearchOpen, setIsSearchOpen] = useState(false);
const [selectedProduct, setSelectedProduct] = useState(null);
const searchRef = useRef(null);

const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return products.filter((item) => {
        const nameMatch = item.productName?.toLowerCase().includes(q);
        const descMatch = item.productDescription?.toLowerCase().includes(q);
        const ingMatch = Array.isArray(item.ingredients)
            ? item.ingredients.some((ing) => ing.toLowerCase().includes(q))
            : false;
        return nameMatch || descMatch || ingMatch;
    });
}, [products, searchQuery]);

useEffect(() => {
    function handleClickOutside(e) {
        if (searchRef.current && !searchRef.current.contains(e.target)) {
            setIsSearchOpen(false);
        }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
}, []);

function handleSearchSubmit(e) {
    e.preventDefault();
    setIsSearchOpen(true);
}

    return (
        <header className='bg-white sticky w-full top-0 z-10'>
            <div className=' '>
                <div className='container hidden mx-auto md:flex items-center justify-between px-5 py-2.5'>
                    <ul className='flex gap-10'>
                        <li className='flex gap-2.5'>
                            <img className='w-5' src="/Location.svg" alt="" />
                            <select className='outline-none'>
                                <option value="">Москва</option>
                                <option value="">Toshkent</option>
                                <option value="">New York</option>
                            </select>
                        </li>
                        <li>
                            {
                                currLanguage.checkAdd
                            }
                        </li>
                        <li>{
                            currLanguage.avgDelivery
                        }
                            <span>: 00:24:19</span></li>
                    </ul>
                    <ul className='flex gap-10'>
                        <li>{
                            currLanguage.workingHours
                        }</li>
                        <li>
                            <button
                                type="button"
                                onClick={() => openAuthModal('login')}
                                className='flex items-center gap-2.5 whitespace-nowrap cursor-pointer hover:text-[#FF7010] transition-colors'
                            >
                                <img src="/Account.svg" alt="" />
                                <span>{user ? user.name : currLanguage.login}</span>
                            </button>
                        </li>
                    </ul>
                </div>
                <hr className='border-t border-gray-300' />
                <div className='container mx-auto flex flex-wrap md:flex-nowrap px-5 justify-between items-center py-3 gap-3 md:gap-6'>
                    <div className='flex whitespace-nowrap gap-2.5'>
                        <img src="/Group 2.svg" alt="" />
                        <Link to="/" className='text-xl'>Куда пицца</Link>
                    </div>
                    <div ref={searchRef} className='relative order-3 md:order-2 w-full md:max-w-md'>
                        <form onSubmit={handleSearchSubmit} className='relative flex items-center'>
                            <FiSearch className='absolute left-3.5 text-gray-400 text-lg pointer-events-none' />
                            <input
                                type="text"
                                value={searchQuery}
                                onFocus={() => setIsSearchOpen(true)}
                                onChange={(e) => {
                                    setSearchQuery(e.target.value);
                                    setIsSearchOpen(true);
                                }}
                                placeholder='Поиск пиццы, бургеров, роллов...'
                                className='w-full h-10.5 pl-10 pr-9 rounded-lg border border-gray-300 bg-gray-50 focus:bg-white focus:border-[#FF7010] outline-none text-sm transition-colors'
                            />
                            {searchQuery && (
                                <button
                                    type="button"
                                    onClick={() => setSearchQuery("")}
                                    aria-label="Очистить поиск"
                                    className='absolute right-3 text-gray-400 hover:text-gray-600 cursor-pointer'
                                >
                                    <FiX className='text-lg' />
                                </button>
                            )}
                        </form>
                        {isSearchOpen && searchQuery.trim() !== "" && (
                            <div className='absolute left-0 right-0 top-full mt-2 bg-white border border-gray-200 rounded-xl shadow-xl max-h-96 overflow-y-auto z-50'>
                                {filteredProducts.length === 0 ? (
                                    <div className='p-5 text-center text-gray-500 text-sm'>
                                        По запросу «{searchQuery}» ничего не найдено
                                    </div>
                                ) : (
                                    <div className='divide-y divide-gray-100'>
                                        {filteredProducts.map((product) => {
                                            const inCart = cart.find((el) => el.id === product.id);
                                            return (
                                                <div
                                                    key={product.id}
                                                    onClick={() => {
                                                        setSelectedProduct(product);
                                                        setIsSearchOpen(false);
                                                    }}
                                                    className='flex items-center justify-between gap-3 p-3 hover:bg-gray-50 transition-colors cursor-pointer'
                                                >
                                                    <div className='flex items-center gap-3 min-w-0'>
                                                        <LazyLoadImage
                                                            src={product.productImg}
                                                            alt={product.productName}
                                                            effect="blur"
                                                            wrapperClassName='shrink-0'
                                                            className='w-12 h-12 rounded-md object-cover'
                                                        />
                                                        <div className='min-w-0'>
                                                            <p className='text-sm font-semibold text-gray-800 truncate'>{product.productName}</p>
                                                            <p className='text-xs font-bold text-[#FF7010]'>{product.price} ₽</p>
                                                        </div>
                                                    </div>
                                                    {inCart ? (
                                                        <div onClick={(e) => e.stopPropagation()} className='flex items-center shrink-0'>
                                                            <button
                                                                type="button"
                                                                onClick={() => decrease(product.id)}
                                                                className='bg-[#FF7010] text-white w-7 h-8 rounded-l cursor-pointer font-semibold'
                                                            >
                                                                -
                                                            </button>
                                                            <span className='border-y border-[#FF7010] text-[#FF7010] w-7 h-8 flex items-center justify-center text-sm font-semibold'>
                                                                {inCart.qty}
                                                            </span>
                                                            <button
                                                                type="button"
                                                                onClick={() => increase(product.id)}
                                                                className='bg-[#FF7010] text-white w-7 h-8 rounded-r cursor-pointer font-semibold'
                                                            >
                                                                +
                                                            </button>
                                                        </div>
                                                    ) : (
                                                        <button
                                                            type="button"
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                addToCart(product);
                                                            }}
                                                            className='bg-[#FF7010] text-white text-xs font-semibold px-3 py-2 rounded-md cursor-pointer shrink-0 hover:bg-[#e5620a]'
                                                        >
                                                            В корзину
                                                        </button>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                    <div className='flex order-2 md:order-3 gap-5 items-center'>
                        <span>
                            <select onChange={(e) => setLanguage(e.target.value)} className='outline-none p-2'>
                                <option value="ru">Ru</option>
                                <option value="uz">Uz</option>
                                <option value="en">En</option>
                            </select>
                        </span>
                        <button className='  bg-[#FF7010] rounded-md cursor-pointer hidden md:flex text-white'>
                            <Link className='flex gap-4.5 py-2 px-4' to="/cart">
                                <div className='relative hidden md:flex'>
                                    <img className='shrink-0 w-[24px] h-[24px]' src="/Shopping bag.svg" alt="" />
                                    {cart.length > 0 ? <span className='absolute text-[14px] flex items-center justify-center rounded-full border border-black w-4 pb-0.5 h-4 bg-[red] -top-1.5 -right-1.5'>{cart.length}</span> : null}
                                </div>
                               
                            </Link>
                        </button>
                    </div>
                </div>
                <hr className='border-t border-gray-300' />
            </div>
            <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
            <AuthModal />
        </header>
    )
}


const HeaderMemo = memo(Header);

export default HeaderMemo