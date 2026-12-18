import React, { useContext, useEffect } from 'react';
import { FiX, FiStar } from 'react-icons/fi';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import { CartContext } from '../context/ChangeCart';
import ProductBadges from './ProductBadges';

function ProductModal({ product, onClose }) {
    const { cart, addToCart, increase, decrease } = useContext(CartContext);

    useEffect(() => {
        if (!product) return;
        function handleKeyDown(e) {
            if (e.key === 'Escape') onClose();
        }
        document.addEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [product, onClose]);

    if (!product) return null;

    const cartItem = cart.find((el) => el.id === product.id);

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="relative bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl grid grid-cols-1 md:grid-cols-2"
            >
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Закрыть"
                    className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 border border-gray-200 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-100 cursor-pointer"
                >
                    <FiX className="text-xl" />
                </button>

                <div className="bg-gray-50 flex items-center justify-center p-6 relative">
                    <div className="absolute top-3 left-3">
                        <ProductBadges
                            discount={product.discount}
                            isPopular={product.isPopular}
                            isSpicy={product.isSpicy}
                            isVegetarian={product.isVegetarian}
                        />
                    </div>
                    <LazyLoadImage
                        src={product.productImg}
                        alt={product.productName}
                        effect="blur"
                        className="w-56 h-56 md:w-64 md:h-64 object-contain rounded-xl"
                    />
                </div>

                <div className="p-6 flex flex-col justify-between gap-5">
                    <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2 pr-6">
                            <h2 className="text-2xl font-bold text-gray-900 leading-tight">
                                {product.productName}
                            </h2>
                        </div>

                        {product.rating && (
                            <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-500">
                                <FiStar className="fill-amber-400 text-amber-400" />
                                <span>{product.rating}</span>
                            </div>
                        )}

                        {product.productDescription && (
                            <p className="text-sm text-gray-600 leading-relaxed">
                                {product.productDescription}
                            </p>
                        )}

                        <div className="flex flex-wrap gap-2 text-xs text-gray-600 pt-1">
                            {product.size && (
                                <span className="px-2.5 py-1 rounded-md bg-gray-100">
                                    Размер: {product.size}
                                </span>
                            )}
                            {product.weight && (
                                <span className="px-2.5 py-1 rounded-md bg-gray-100">
                                    Вес: {product.weight} г
                                </span>
                            )}
                            {product.calories && (
                                <span className="px-2.5 py-1 rounded-md bg-gray-100">
                                    {product.calories} ккал
                                </span>
                            )}
                        </div>

                        {Array.isArray(product.ingredients) && product.ingredients.length > 0 && (
                            <div className="pt-1">
                                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-1.5">
                                    Состав
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                    {product.ingredients.map((ing, idx) => (
                                        <span
                                            key={idx}
                                            className="px-2.5 py-1 text-xs rounded-full border border-gray-200 text-gray-700 bg-white"
                                        >
                                            {ing}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center justify-between gap-4 pt-3 border-t border-gray-100">
                        <span className="text-2xl font-bold text-[#FF7010] whitespace-nowrap">
                            {product.price} ₽
                        </span>
                        {cartItem ? (
                            <div className="flex items-center">
                                <button
                                    type="button"
                                    onClick={() => decrease(product.id)}
                                    className="bg-[#FF7010] text-white w-10 h-11 rounded-l-lg cursor-pointer font-semibold text-lg"
                                >
                                    -
                                </button>
                                <span className="border-y border-[#FF7010] text-[#FF7010] w-10 h-11 flex items-center justify-center font-semibold">
                                    {cartItem.qty}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => increase(product.id)}
                                    className="bg-[#FF7010] text-white w-10 h-11 rounded-r-lg cursor-pointer font-semibold text-lg"
                                >
                                    +
                                </button>
                            </div>
                        ) : (
                            <button
                                type="button"
                                onClick={() => addToCart(product)}
                                className="flex-1 bg-[#FF7010] hover:bg-[#e5620a] text-white font-semibold h-11 px-5 rounded-lg cursor-pointer transition-colors"
                            >
                                В корзину
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductModal;

