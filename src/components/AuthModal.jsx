import React, { useContext, useEffect, useState } from 'react';
import { FiX, FiUser, FiPhone, FiMail, FiLogOut } from 'react-icons/fi';
import { AuthContext } from '../context/AuthContext';

function AuthModal() {
    const {
        user,
        isAuthModalOpen,
        authTab,
        setAuthTab,
        closeAuthModal,
        login,
        register,
        logout,
    } = useContext(AuthContext);

    const [identifier, setIdentifier] = useState('');
    const [loginPassword, setLoginPassword] = useState('');

    const [regName, setRegName] = useState('');
    const [regPhone, setRegPhone] = useState('');
    const [regEmail, setRegEmail] = useState('');
    const [regPassword, setRegPassword] = useState('');

    const [error, setError] = useState('');

    useEffect(() => {
        if (!isAuthModalOpen) return;
        function handleKeyDown(e) {
            if (e.key === 'Escape') closeAuthModal();
        }
        document.addEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [isAuthModalOpen, closeAuthModal]);

    if (!isAuthModalOpen) return null;

    function handleLoginSubmit(e) {
        e.preventDefault();
        setError('');
        const res = login({ identifier, password: loginPassword });
        if (!res.ok) {
            setError(res.error);
            return;
        }
        setIdentifier('');
        setLoginPassword('');
        closeAuthModal();
    }

    function handleRegisterSubmit(e) {
        e.preventDefault();
        setError('');
        const res = register({
            name: regName,
            phone: regPhone,
            email: regEmail,
            password: regPassword,
        });
        if (!res.ok) {
            setError(res.error);
            return;
        }
        setRegName('');
        setRegPhone('');
        setRegEmail('');
        setRegPassword('');
        closeAuthModal();
    }

    return (
        <div
            onClick={closeAuthModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="relative bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl"
            >
                <button
                    type="button"
                    onClick={closeAuthModal}
                    aria-label="Закрыть"
                    className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 cursor-pointer"
                >
                    <FiX className="text-xl" />
                </button>

                {user ? (
                    <div className="space-y-5">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-[#FF7010]/15 text-[#FF7010] flex items-center justify-center text-xl font-bold">
                                {user.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
                                <p className="text-xs text-gray-500">Личный кабинет</p>
                            </div>
                        </div>

                        <div className="space-y-2.5 bg-gray-50 rounded-xl p-4 text-sm text-gray-700">
                            <div className="flex items-center gap-2.5">
                                <FiPhone className="text-[#FF7010]" />
                                <span>{user.phone}</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <FiMail className="text-[#FF7010]" />
                                <span>{user.email}</span>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => {
                                logout();
                                closeAuthModal();
                            }}
                            className="w-full h-11 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                        >
                            <FiLogOut />
                            Выйти из аккаунта
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="flex gap-2 bg-gray-100 p-1 rounded-xl mb-5 mr-8">
                            <button
                                type="button"
                                onClick={() => {
                                    setAuthTab('login');
                                    setError('');
                                }}
                                className={`flex-1 py-2 rounded-lg text-sm font-semibold cursor-pointer transition-colors ${
                                    authTab === 'login'
                                        ? 'bg-[#FF7010] text-white'
                                        : 'text-gray-600 hover:text-gray-900'
                                }`}
                            >
                                Вход
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setAuthTab('register');
                                    setError('');
                                }}
                                className={`flex-1 py-2 rounded-lg text-sm font-semibold cursor-pointer transition-colors ${
                                    authTab === 'register'
                                        ? 'bg-[#FF7010] text-white'
                                        : 'text-gray-600 hover:text-gray-900'
                                }`}
                            >
                                Регистрация
                            </button>
                        </div>

                        {error && (
                            <p className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                                {error}
                            </p>
                        )}

                        {authTab === 'login' ? (
                            <form onSubmit={handleLoginSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm text-gray-600 mb-1">
                                        Телефон или Email
                                    </label>
                                    <div className="relative flex items-center">
                                        <FiUser className="absolute left-3 text-gray-400" />
                                        <input
                                            type="text"
                                            value={identifier}
                                            onChange={(e) => setIdentifier(e.target.value)}
                                            placeholder="+7... или example@mail.ru"
                                            className="w-full h-11 pl-9 pr-3 rounded-lg border border-gray-300 focus:border-[#FF7010] outline-none text-sm"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-600 mb-1">Пароль</label>
                                    <input
                                        type="password"
                                        value={loginPassword}
                                        onChange={(e) => setLoginPassword(e.target.value)}
                                        placeholder="Введите пароль"
                                        className="w-full h-11 px-3 rounded-lg border border-gray-300 focus:border-[#FF7010] outline-none text-sm"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full h-11 bg-[#FF7010] hover:bg-[#e5620a] text-white font-semibold rounded-lg cursor-pointer transition-colors"
                                >
                                    Войти
                                </button>
                            </form>
                        ) : (
                            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
                                <div>
                                    <label className="block text-sm text-gray-600 mb-1">Имя*</label>
                                    <input
                                        type="text"
                                        value={regName}
                                        onChange={(e) => setRegName(e.target.value)}
                                        placeholder="Ваше имя"
                                        className="w-full h-11 px-3 rounded-lg border border-gray-300 focus:border-[#FF7010] outline-none text-sm"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-600 mb-1">Телефон*</label>
                                    <input
                                        type="text"
                                        value={regPhone}
                                        onChange={(e) => setRegPhone(e.target.value)}
                                        placeholder="+7 (999) 000-00-00"
                                        className="w-full h-11 px-3 rounded-lg border border-gray-300 focus:border-[#FF7010] outline-none text-sm"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-600 mb-1">Email*</label>
                                    <input
                                        type="email"
                                        value={regEmail}
                                        onChange={(e) => setRegEmail(e.target.value)}
                                        placeholder="example@mail.ru"
                                        className="w-full h-11 px-3 rounded-lg border border-gray-300 focus:border-[#FF7010] outline-none text-sm"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-600 mb-1">
                                        Пароль* (от 6 символов)
                                    </label>
                                    <input
                                        type="password"
                                        value={regPassword}
                                        onChange={(e) => setRegPassword(e.target.value)}
                                        placeholder="Придумайте пароль"
                                        className="w-full h-11 px-3 rounded-lg border border-gray-300 focus:border-[#FF7010] outline-none text-sm"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full h-11 bg-[#FF7010] hover:bg-[#e5620a] text-white font-semibold rounded-lg cursor-pointer transition-colors"
                                >
                                    Зарегистрироваться
                                </button>
                            </form>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}

export default AuthModal;

