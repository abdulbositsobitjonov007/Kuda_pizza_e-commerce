import React from 'react';

function ProductBadges({ discount, isPopular, isSpicy, isVegetarian, compact = false }) {
    const sizeClass = compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-0.5 text-xs';

    return (
        <div className="flex flex-wrap gap-1">
            {discount > 0 && (
                <span className={`${sizeClass} font-bold rounded-full bg-amber-400 text-gray-900`}>
                    -{discount}%
                </span>
            )}
            {isPopular && (
                <span className={`${sizeClass} font-semibold rounded-full bg-[#FF7010] text-white`}>
                    Хит
                </span>
            )}
            {isSpicy ? (
                <span className={`${sizeClass} font-semibold rounded-full bg-red-500 text-white`}>
                    Острое
                </span>
            ) : (
                null
            )}
            {isVegetarian && (
                <span className={`${sizeClass} font-semibold rounded-full bg-green-600 text-white`}>
                    Веган
                </span>
            )}
        </div>
    );
}

export default ProductBadges;
