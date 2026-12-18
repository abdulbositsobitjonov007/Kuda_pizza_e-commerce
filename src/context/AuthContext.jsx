import React, { createContext, useState } from 'react';

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();

const USERS_KEY = 'kuda_pizza_users';
const CURRENT_USER_KEY = 'kuda_pizza_user';

function readStorage(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

function AuthProvider({ children }) {
    const [user, setUser] = useState(() => readStorage(CURRENT_USER_KEY, null));
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [authTab, setAuthTab] = useState('login');

    function openAuthModal(tab = 'login') {
        setAuthTab(tab);
        setIsAuthModalOpen(true);
    }

    function closeAuthModal() {
        setIsAuthModalOpen(false);
    }

    function register({ name, phone, email, password }) {
        const trimmedName = name.trim();
        const trimmedPhone = phone.trim();
        const trimmedEmail = email.trim().toLowerCase();

        if (!trimmedName || !trimmedPhone || !trimmedEmail || !password) {
            return { ok: false, error: 'Заполните все обязательные поля.' };
        }
        if (password.length < 6) {
            return { ok: false, error: 'Пароль должен содержать минимум 6 символов.' };
        }

        const users = readStorage(USERS_KEY, []);
        const exists = users.some(
            (u) => u.email === trimmedEmail || u.phone === trimmedPhone
        );
        if (exists) {
            return { ok: false, error: 'Пользователь с таким email или телефоном уже существует.' };
        }

        const newUser = {
            id: Date.now().toString(),
            name: trimmedName,
            phone: trimmedPhone,
            email: trimmedEmail,
            password,
        };

        const updatedUsers = [...users, newUser];
        localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));

        const publicUser = {
            id: newUser.id,
            name: newUser.name,
            phone: newUser.phone,
            email: newUser.email,
        };
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(publicUser));
        setUser(publicUser);
        return { ok: true };
    }

    function login({ identifier, password }) {
        const trimmedId = identifier.trim().toLowerCase();
        if (!trimmedId || !password) {
            return { ok: false, error: 'Введите телефон/email и пароль.' };
        }

        const users = readStorage(USERS_KEY, []);
        const found = users.find(
            (u) =>
                (u.email === trimmedId || u.phone.toLowerCase() === trimmedId) &&
                u.password === password
        );

        if (!found) {
            return { ok: false, error: 'Неверный логин или пароль.' };
        }

        const publicUser = {
            id: found.id,
            name: found.name,
            phone: found.phone,
            email: found.email,
        };
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(publicUser));
        setUser(publicUser);
        return { ok: true };
    }

    function logout() {
        localStorage.removeItem(CURRENT_USER_KEY);
        setUser(null);
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthModalOpen,
                authTab,
                setAuthTab,
                openAuthModal,
                closeAuthModal,
                register,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;

