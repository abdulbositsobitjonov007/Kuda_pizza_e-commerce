import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios';
import { FiStar } from 'react-icons/fi';
import { CartContext } from '../../context/ChangeCart';
import { AuthContext } from '../../context/AuthContext';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import useGet from '../../hooks/useGet';
import { SliderSkeleton } from '../../components/Loader';
import ProductModal from '../../components/ProductModal';
import ProductBadges from '../../components/ProductBadges';
import { LazyLoadImage } from 'react-lazy-load-image-component';


import 'swiper/css/pagination';

function CartPage() {

    const { cart, setCart, increase, decrease, addToCart } = useContext(CartContext);
    const { user, openAuthModal } = useContext(AuthContext);
    const { data: products, loading: productsLoading } = useGet("products");
    const [selectedProduct, setSelectedProduct] = useState(null);

    const [name, setName] = useState(() => user?.name || "");
    const [phone, setPhone] = useState(() => user?.phone || "");
    const [email, setEmail] = useState(() => user?.email || "");

    useEffect(() => {
        if (!user) return;
        setName((prev) => prev || user.name || "");
        setPhone((prev) => prev || user.phone || "");
        setEmail((prev) => prev || user.email || "");
    }, [user]);
    const [deliveryType, setDeliveryType] = useState("Доставка");
    const [street, setStreet] = useState("");
    const [house, setHouse] = useState("");
    const [entrance, setEntrance] = useState("");
    const [floor, setFloor] = useState("");
    const [apartment, setApartment] = useState("");
    const [intercom, setIntercom] = useState("");
    const [orderTime, setOrderTime] = useState("Как можно скорее");
    const [payment, setPayment] = useState("Наличными");
    const [changeType, setChangeType] = useState("Без сдачи");
    const [changeAmount, setChangeAmount] = useState("");
    const [comment, setComment] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    const totalPrice = cart.reduce((acc, item) => acc + Number(item.price || 0) * item.qty, 0).toFixed(2);

    async function handleOrderSubmit(e) {
        e.preventDefault();
        setSubmitStatus(null);

        if (!user) {
            setSubmitStatus({ type: "error", message: "Войдите или зарегистрируйтесь, чтобы оформить заказ." });
            openAuthModal('login');
            return;
        }

        if (cart.length === 0) {
            setSubmitStatus({ type: "error", message: "Добавьте товары в корзину перед оформлением заказа." });
            return;
        }
        if (!name.trim() || !phone.trim()) {
            setSubmitStatus({ type: "error", message: "Пожалуйста, укажите имя и номер телефона." });
            return;
        }
        if (deliveryType === "Доставка" && !street.trim()) {
            setSubmitStatus({ type: "error", message: "Пожалуйста, укажите улицу для доставки." });
            return;
        }

        const botToken = import.meta.env.VITE_BOT_TOKEN;
        const chatId = import.meta.env.VITE_CHAT_ID;

        const itemsText = cart
            .map((item, idx) => `${idx + 1}. ${item.productName} x${item.qty} — ${(Number(item.price || 0) * item.qty).toFixed(2)} ₽`)
            .join("\n");

        const addressParts = [
            street && `Улица: ${street}`,
            house && `Дом: ${house}`,
            entrance && `Подъезд: ${entrance}`,
            floor && `Этаж: ${floor}`,
            apartment && `Кв.: ${apartment}`,
            intercom && `Домофон: ${intercom}`,
        ].filter(Boolean).join(", ");

        const text = [
            "Новый заказ!",
            "",
            `Имя: ${name}`,
            `Телефон: ${phone}`,
            email ? `Почта: ${email}` : null,
            `Способ получения: ${deliveryType}`,
            deliveryType === "Доставка" && addressParts ? `Адрес: ${addressParts}` : null,
            `Время: ${orderTime}`,
            `Оплата: ${payment}`,
            `Сдача: ${changeType === "Сдача с" && changeAmount ? `С ${changeAmount} ₽` : changeType}`,
            comment ? `Комментарий: ${comment}` : null,
            "",
            "Товары:",
            itemsText,
            "",
            `Итого: ${totalPrice} ₽`,
        ].filter((line) => line !== null).join("\n");

        setSubmitting(true);
        try {
            await axios.post(`https://api.telegram.org/bot${botToken}/sendMessage`, {
                chat_id: chatId,
                text,
            });
            setSubmitStatus({ type: "success", message: "Заказ успешно оформлен и отправлен!" });
            setCart([]);
            setName("");
            setPhone("");
            setEmail("");
            setStreet("");
            setHouse("");
            setEntrance("");
            setFloor("");
            setApartment("");
            setIntercom("");
            setChangeAmount("");
            setComment("");
        } catch (err) {
            console.error(err);
            setSubmitStatus({ type: "error", message: "Не удалось отправить заказ. Попробуйте еще раз." });
        } finally {
            setSubmitting(false);
        }
    }


    return (
        <>
            <section className=' py-15 bg-gray-100 px-5'>
                <div className='max-w-225 w-full mx-auto'>
                    <h2 className='text-4xl font-bold pb-10'>Ваш заказ</h2>
                    <div className='flex flex-col gap-3'>
                        {cart.length <= 0 ? <div className='flex flex-col justify-center items-center pt-25 gap-5'>
                            <div>
                                <LazyLoadImage className='w-60 rounded-4xl' src="/image_processing20201106-11709-18misc6.gif" alt="" effect="blur" />
                            </div>
                            <h1 className='text-2xl pb-25 font-semibold'>Корзина пуста</h1>
                        </div> :
                            cart.map(item => (
                                <div key={item.id} onClick={() => setSelectedProduct(item)} className='flex flex-col gap-5 items-start sm:flex-row w-full sm:min-h-32 bg-white sm:justify-between rounded-2xl sm:items-center border-b border-gray-300 py-5 px-5 cursor-pointer hover:border-[#FF7010]/60 transition-colors'>
                                    <div className='flex w-full gap-5 items-center'>
                                        <LazyLoadImage wrapperClassName="shrink-0" className='w-20 h-20 object-contain rounded-md' src={item.productImg} alt={item.productName} effect="blur" />

                                        <div className='w-full space-y-1.5'>
                                            <h3 className='text-[20px] md:text-[24px] xl:text-[28px] font-semibold w-full leading-tight'>{item.productName}</h3>
                                            <ProductBadges
                                                compact
                                                discount={item.discount}
                                                isPopular={item.isPopular}
                                                isSpicy={item.isSpicy}
                                                isVegetarian={item.isVegetarian}
                                            />
                                        </div>
                                    </div>
                                    <div onClick={(e) => e.stopPropagation()} className='flex justify-between sm:justify-end w-full gap-10 items-center'>
                                        <div className='flex gap-6.5 border-4 text-[30px] text-[#FF7010] border-[#FF7010] rounded-md px-3 lg:py-2.5 bg-[#ff88003e]'>
                                            <button onClick={() => decrease(item.id)} className='cursor-pointer lg:w-8 lg:h-8 flex items-center justify-center'>-</button>
                                            <span className='text-[25px] flex items-center justify-center'>{item.qty}</span>
                                            <button onClick={() => increase(item.id)} className='cursor-pointer lg:w-8 lg:h-8 flex items-center justify-center'>+</button>
                                        </div>
                                        <h2 className='w-25.5 pr-5 whitespace-nowrap text-xl font-semibold text-[#FF7010]'>{(Number(item.price || 0) * item.qty).toFixed(2)} ₽</h2>
                                    </div>

                                </div>
                            ))
                        }
                        <div className='flex justify-between items-center bg-white h-20 px-5 rounded-2xl border border-gray-300'>
                            <div className='flex w-full gap-3.5'>
                                <input className='outline-none border border-gray-300 max-w-62.5  w-full h-12 rounded-md px-3' placeholder='Промокод' type="text" />
                                <button className='bg-[#FF7010] cursor-pointer w-12 flex items-center justify-center text-white h-12 rounded-md p-2'><img src="/Send.svg" alt="" /></button>
                            </div>
                            <h2 className='whitespace-nowrap text-xl font-semibold text-[#FF7010] text-end'>Итого: {totalPrice} ₽</h2>
                        </div>
                    </div>
                    <div className='mt-10'>
                        <h1 className='text-2xl font-semibold'>Добавить к заказу?</h1>
                        {productsLoading ? <SliderSkeleton /> : (
                        <Swiper
                            slidesPerView={1}
                            spaceBetween={10}
                            loop={true}
                            autoplay={{ delay: 3500, disableOnInteraction: false }}
                            breakpoints={{
                                0: {
                                    slidesPerView: 2,
                                    spaceBetween: 20,
                                },
                                768: {
                                    slidesPerView: 3,
                                    spaceBetween: 20,
                                },
                                1024: {
                                    slidesPerView: 4,
                                    spaceBetween: 20,
                                },
                            }}
                            modules={[ Autoplay]}
                            className="mySwiper"
                        >
                            {
                                products.filter((res) => res.categoryId === "4").length === 0 ? (
                                    <div className="p-10 text-center">Нет товаров для этой категории.</div>
                                ) : (
                                    products.filter((res) => res.categoryId === "4").map((product) => (
                                        <SwiperSlide key={product.id}>
                                            <div onClick={() => setSelectedProduct(product)} className='bg-white mt-10 rounded-lg shrink-0 max-w-95 w-full border border-gray-300 p-4 sm:p-5 cursor-pointer hover:border-[#FF7010]/60 transition-colors flex flex-col justify-between'>
                                                <div>
                                                    <div className='relative'>
                                                        <div className='absolute top-1.5 left-1.5 z-1'>
                                                            <ProductBadges
                                                                compact
                                                                discount={product.discount}
                                                                isPopular={product.isPopular}
                                                                isSpicy={product.isSpicy}
                                                                isVegetarian={product.isVegetarian}
                                                            />
                                                        </div>
                                                        {product.rating && (
                                                            <span className='absolute bottom-1.5 right-1.5 z-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/90 border border-gray-200 text-xs font-semibold text-amber-500'>
                                                                <FiStar className='fill-amber-400 text-amber-400' />
                                                                {product.rating}
                                                            </span>
                                                        )}
                                                        <LazyLoadImage src={product.productImg} alt={product.productName} effect="blur" wrapperClassName="w-full block" className='w-full h-47.5 object-contain rounded-md' />
                                                    </div>
                                                    <h3 className='text-lg sm:text-xl font-semibold line-clamp-1 mt-2'>{product.productName}</h3>
                                                    {product.productDescription && (
                                                        <p className='text-xs text-gray-500 line-clamp-2 mt-1'>{product.productDescription}</p>
                                                    )}
                                                    {(product.weight || product.calories) && (
                                                        <p className='text-[11px] text-gray-400 mt-1'>
                                                            {[product.weight && `${product.weight} г`, product.calories && `${product.calories} ккал`].filter(Boolean).join(' • ')}
                                                        </p>
                                                    )}
                                                </div>
                                                <div className='flex items-center justify-between mt-4'>

                                                    <div className='w-full' onClick={(e) => e.stopPropagation()}>
                                                        <div className='w-full'>
                                                            {
                                                                cart.find((el) => el.id === product.id) ?
                                                                    (<div className='flex w-full border-[#FF7010] rounded-md'>
                                                                        <button onClick={() => decrease(product.id)} className='bg-[#FF7010] font-semibold cursor-pointer text-white w-full h-12 rounded rounded-r-none'>
                                                                            -
                                                                        </button>
                                                                        <span className='bg-[#ffffff] cursor-pointer text-[#FF7010] border w-full h-12 flex items-center justify-center'>
                                                                            {cart.find((el) => el.id === product.id).qty}
                                                                        </span>
                                                                        <button onClick={() => increase(product.id)} className='bg-[#FF7010] font-semibold cursor-pointer text-white w-full h-12 rounded rounded-l-none'>
                                                                            +
                                                                        </button>
                                                                    </div>)
                                                                    :
                                                                    (<button onClick={() => addToCart(product)} className='bg-[#FF7010] max-w-100 w-full font-semibold cursor-pointer text-white h-12 rounded'>{product.price} ₽</button>)
                                                            }

                                                        </div>
                                                       
                                                    </div>
                                                </div>
                                            </div>
                                        </SwiperSlide>
                                    ))
                                )
                            }
                        </Swiper>
                        )}
                    </div>
                    <div className='mt-10'>
                        <h1 className='text-2xl font-semibold'>Напитки</h1>
                        {productsLoading ? <SliderSkeleton /> : (
                        <Swiper
                            slidesPerView={1}
                            spaceBetween={10}
                            loop={true}
                            autoplay={{ delay: 3500, disableOnInteraction: false }}
                            breakpoints={{
                                0: {
                                    slidesPerView: 2,
                                    spaceBetween: 20,
                                },
                                768: {
                                    slidesPerView: 3,
                                    spaceBetween: 20,
                                },
                                1024: {
                                    slidesPerView: 4,
                                    spaceBetween: 20,
                                },
                            }}
                            modules={[Autoplay]}
                            className="mySwiper"
                        >
                            {
                                products.filter((res) => res.categoryId === "7").length === 0 ? (
                                    <div className="p-10 text-center">Нет товаров для этой категории.</div>
                                ) : (
                                    products.filter((res) => res.categoryId === "7").map((product) => (
                                        <SwiperSlide key={product.id}>
                                            <div onClick={() => setSelectedProduct(product)} className='bg-white mt-10 rounded-lg shrink-0 max-w-95 w-full border border-gray-300 p-4 sm:p-5 cursor-pointer hover:border-[#FF7010]/60 transition-colors flex flex-col justify-between'>
                                                <div>
                                                    <div className='relative'>
                                                        <div className='absolute top-1.5 left-1.5 z-1'>
                                                            <ProductBadges
                                                                compact
                                                                discount={product.discount}
                                                                isPopular={product.isPopular}
                                                                isSpicy={product.isSpicy}
                                                                isVegetarian={product.isVegetarian}
                                                            />
                                                        </div>
                                                        {product.rating && (
                                                            <span className='absolute bottom-1.5 right-1.5 z-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/90 border border-gray-200 text-xs font-semibold text-amber-500'>
                                                                <FiStar className='fill-amber-400 text-amber-400' />
                                                                {product.rating}
                                                            </span>
                                                        )}
                                                        <LazyLoadImage src={product.productImg} alt={product.productName} effect="blur" wrapperClassName="w-full block" className='w-full h-47.5 object-contain rounded-md' />
                                                    </div>
                                                    <h3 className='text-lg sm:text-xl font-semibold line-clamp-1 mt-2'>{product.productName}</h3>
                                                    {product.productDescription && (
                                                        <p className='text-xs text-gray-500 line-clamp-2 mt-1'>{product.productDescription}</p>
                                                    )}
                                                    {(product.weight || product.calories) && (
                                                        <p className='text-[11px] text-gray-400 mt-1'>
                                                            {[product.weight && `${product.weight} г`, product.calories && `${product.calories} ккал`].filter(Boolean).join(' • ')}
                                                        </p>
                                                    )}
                                                </div>
                                                <div className='flex items-center justify-between mt-4'>

                                                    <div className='w-full' onClick={(e) => e.stopPropagation()}>
                                                        <div className='w-full'>
                                                            {
                                                                cart.find((el) => el.id === product.id) ?
                                                                    (<div className='flex w-full border-[#FF7010] rounded-md'>
                                                                        <button onClick={() => decrease(product.id)} className='bg-[#FF7010] font-semibold cursor-pointer text-white w-full h-12 rounded rounded-r-none'>
                                                                            -
                                                                        </button>
                                                                        <span className='bg-[#ffffff] cursor-pointer text-[#FF7010] border w-full h-12 flex items-center justify-center'>
                                                                            {cart.find((el) => el.id === product.id).qty}
                                                                        </span>
                                                                        <button onClick={() => increase(product.id)} className='bg-[#FF7010] font-semibold cursor-pointer text-white w-full h-12 rounded rounded-l-none'>
                                                                            +
                                                                        </button>
                                                                    </div>)
                                                                    :
                                                                    (<button onClick={() => addToCart(product)} className='bg-[#FF7010] max-w-100 w-full font-semibold cursor-pointer text-white h-12 rounded'>{product.price} ₽</button>)
                                                            }

                                                        </div>

                                                    </div>
                                                </div>
                                            </div>
                                        </SwiperSlide>
                                    ))
                                )
                            }
                        </Swiper>
                        )}
                    </div>
                    <form onSubmit={handleOrderSubmit}>
                        <div className='mt-10'>
                            <h1 className='text-2xl font-semibold'>О вас</h1>
                            <div className='flex flex-wrap md:flex-nowrap items-center w-full justify-between gap-5 mt-5'>
                                <div className='w-full flex flex-col gap-3'>
                                    <label className='text-gray-500' htmlFor="name">Имя*</label>
                                    <input id='name' value={name} onChange={(e) => setName(e.target.value)} className='w-full pl-5 h-12 rounded-xl  border-gray-300 border outline-none bg-white' type="text" placeholder='Введите ваше имя' />
                                </div>
                                <div className='w-full flex flex-col gap-3'>
                                    <label className='text-gray-500' htmlFor="phone">Номер телефона*</label>
                                    <input id='phone' value={phone} onChange={(e) => setPhone(e.target.value)} className='w-full pl-5 h-12 rounded-xl border-gray-300 border outline-none bg-white' type="text" placeholder='Введите номер телефона' />
                                </div>
                                <div className='w-full flex flex-col gap-3'>
                                    <label className='text-gray-500' htmlFor="email">Почта</label>
                                    <input id='email' value={email} onChange={(e) => setEmail(e.target.value)} className='w-full pl-5 h-12 rounded-xl border-gray-300 border outline-none bg-white' type="text" placeholder='Введите почту' />
                                </div>
                            </div>
                        </div>
                        <hr className='my-5 text-gray-300' />
                        <div>
                            <div className='flex flex-wrap sm:flex-nowrap items-center justify-between gap-5 w-full mb-5'>
                                <h1 className='text-2xl font-semibold'>Доставка</h1>
                                <div className='flex max-w-87 w-full bg-white rounded-xl'>
                                    <button type="button" onClick={() => setDeliveryType("Доставка")} className={`w-full max-w-43.75 h-12 rounded-xl cursor-pointer ${deliveryType === "Доставка" ? "bg-[#FF7010] text-white" : ""}`}>Доставка</button>
                                    <button type="button" onClick={() => setDeliveryType("Самовывоз")} className={`w-full max-w-43.75 h-12 rounded-xl cursor-pointer ${deliveryType === "Самовывоз" ? "bg-[#FF7010] text-white" : ""}`}>Самовывоз</button>
                                </div>
                            </div>
                            <div >
                                {deliveryType === "Доставка" && (
                                    <>
                                        <div className='flex flex-col gap-3 mb-5'>
                                            <label className='text-gray-500' htmlFor="street">Улица*</label>
                                            <input id='street' value={street} onChange={(e) => setStreet(e.target.value)} className='w-full pl-5 h-12 rounded-md border-gray-300 border outline-none bg-white' type="text" />
                                        </div>
                                        <div className='flex gap-5 mb-5 w-full flex-wrap md:flex-nowrap'>
                                            <div className='flex flex-col gap-2 w-full'>
                                                <label className='text-gray-500' htmlFor="house">Дом</label>
                                                <input id='house' value={house} onChange={(e) => setHouse(e.target.value)} className='w-full pl-5 h-12 rounded-md border-gray-300 border outline-none bg-white' type="text" />
                                            </div>
                                            <div className='flex flex-col gap-2 w-full'>
                                                <label className='text-gray-500' htmlFor="entrance">Подъезд</label>
                                                <input id='entrance' value={entrance} onChange={(e) => setEntrance(e.target.value)} className='w-full pl-5 h-12 rounded-md border-gray-300 border outline-none bg-white' type="text" />
                                            </div>
                                            <div className='flex flex-col gap-2 w-full'>
                                                <label className='text-gray-500' htmlFor="floor">Этаж</label>
                                                <input id='floor' value={floor} onChange={(e) => setFloor(e.target.value)} className='w-full pl-5 h-12 rounded-md border-gray-300 border outline-none bg-white' type="text" />
                                            </div>
                                            <div className='flex flex-col gap-2 w-full'>
                                                <label className='text-gray-500' htmlFor="apartment">Квартира</label>
                                                <input id='apartment' value={apartment} onChange={(e) => setApartment(e.target.value)} className='w-full pl-5 h-12 rounded-md border-gray-300 border outline-none bg-white' type="text" />
                                            </div>
                                            <div className='flex flex-col gap-2 w-full'>
                                                <label className='text-gray-500' htmlFor="intercom">Домофон</label>
                                                <input id='intercom' value={intercom} onChange={(e) => setIntercom(e.target.value)} className='w-full pl-5 h-12 rounded-md border-gray-300 border outline-none bg-white' type="text" />
                                            </div>
                                        </div>
                                    </>
                                )}
                                <div>
                                    <h2 className='text-gray-500'>Когда выполнить заказ?</h2>
                                    <div className='flex flex-wrap gap-5 mt-3'>
                                        <div className='flex items-center gap-2'>
                                            <input id='asap' name='orderTime' checked={orderTime === "Как можно скорее"} onChange={() => setOrderTime("Как можно скорее")} className='w-4 h-4' type="radio" />
                                            <label htmlFor="asap">Как можно скорее</label>
                                        </div>
                                        <div className='flex items-center gap-2'>
                                            <input id='scheduled' name='orderTime' checked={orderTime === "По времени"} onChange={() => setOrderTime("По времени")} className='w-4 h-4' type="radio" />
                                            <label htmlFor="scheduled">По времени</label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <hr className='my-5 text-gray-300' />
                        <div>
                            <h2 className='font-semibold text-2xl'>Оплата</h2>
                            <div className='flex flex-wrap gap-5 mt-3'>
                                <div className='flex items-center gap-2'>
                                    <input className='w-4 h-4' type="radio" id="payment1" name="payment" checked={payment === "Наличными"} onChange={() => setPayment("Наличными")} />
                                    <label htmlFor="payment1">Наличными</label>
                                </div>
                                <div className='flex items-center gap-2'>
                                    <input className='w-4 h-4' type="radio" id="payment2" name="payment" checked={payment === "Картой"} onChange={() => setPayment("Картой")} />
                                    <label htmlFor="payment2">Картой</label>
                                </div>
                                <div className='flex items-center gap-2'>
                                    <input className='w-4 h-4' type="radio" id="payment3" name="payment" checked={payment === "Apple Pay"} onChange={() => setPayment("Apple Pay")} />
                                    <label htmlFor="payment3">Apple Pay</label>
                                </div>
                            </div>
                        </div>
                        <hr className='my-5 text-gray-300' />
                        <div>
                            <h2 className='font-semibold text-2xl'>Сдача</h2>
                            <div className='flex flex-wrap gap-5 mt-3'>
                                <div className='flex items-center gap-2'>
                                    <input className='w-4 h-4' type="radio" id="change1" name="change" checked={changeType === "Без сдачи"} onChange={() => setChangeType("Без сдачи")} />
                                    <label htmlFor="change1">Без сдачи</label>
                                </div>
                                <div className='flex items-center gap-2'>
                                    <div className='flex items-center gap-2'>
                                        <input className='w-4 h-4' type="radio" id="change2" name="change" checked={changeType === "Сдача с"} onChange={() => setChangeType("Сдача с")} />
                                        <label htmlFor="change2">Сдача с</label>
                                    </div>
                                    <input className='w-36 h-12 border border-gray-300 bg-white rounded-md p-2' placeholder='0                        ₽' type="text" id="changeAmount" value={changeAmount} onChange={(e) => { setChangeType("Сдача с"); setChangeAmount(e.target.value); }} />
                                </div>
                            </div>
                        </div>
                        <hr className='my-5 text-gray-300' />
                        <div>
                            <h2 className='font-semibold text-2xl mb-5'>Комментарий</h2>
                            <div>
                                <input className='w-full h-32 border flex pb-20 pl-5 border-gray-300 bg-white rounded-md p-2' type="text" name="comment" id="comment" value={comment} onChange={(e) => setComment(e.target.value)} placeholder='Ваш комментарий' />
                            </div>
                        </div>
                        <hr className='my-5 text-gray-300' />
                        {!user && (
                            <div className='mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-orange-200 bg-orange-50 px-4 py-3 text-sm text-gray-800'>
                                <span>Чтобы добавлять товары в корзину и оформлять заказ, войдите в аккаунт.</span>
                                <button
                                    type="button"
                                    onClick={() => openAuthModal('login')}
                                    className='px-4 py-2 rounded-lg bg-[#FF7010] text-white font-semibold cursor-pointer hover:bg-[#e5620a]'
                                >
                                    Войти
                                </button>
                            </div>
                        )}
                        {submitStatus && (
                            <p className={`mb-4 font-medium ${submitStatus.type === "success" ? "text-green-600" : "text-red-600"}`}>
                                {submitStatus.message}
                            </p>
                        )}
                        <div className='flex items-center justify-between mb-10'>
                            <h2 className='font-semibold whitespace-nowrap text-[#FF7010] text-xl md:text-2xl mb-5'>Итого: {totalPrice} ₽</h2>
                            <button type="submit" disabled={submitting} className='w-44.5 h-12 bg-[#FF7010] cursor-pointer text-white rounded-md disabled:opacity-60'>
                                {submitting ? "Отправка..." : "Оформить заказ"}
                            </button>
                        </div>
                    </form>
                </div>
                <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
            </section>
        </>
    )
}

export default CartPage