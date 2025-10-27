import React, { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext();
const LOCAL_STORAGE_KEY = 'miAppCarritoItems';

const getInitialCartItems = () => {
    const storedItems = localStorage.getItem(LOCAL_STORAGE_KEY);
    return storedItems ? JSON.parse(storedItems) : [];
}

export const CartProvider = ({ children }) => {


    const [cartItems, setCartItems] = useState(getInitialCartItems);

    useEffect(() => {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cartItems));
    }, [cartItems])

    //aniadir
    const addToCart = (product) => {
        const existingItem = cartItems.find(item => item.id === product.id);

        if (existingItem) {
            increQuantity(product.id);
        } else {
            setCartItems([...cartItems, { ...product, quantity: 1 }])
        }

    }
    //eliminar
    const removeItem = (productId) => {
        const newCart = cartItems.filter(item => item.id !== productId);
        setCartItems(newCart)
    }
    //aumentar
    const increQuantity = (productId) => {
        const newCart = cartItems.map(item => item.id === productId
            ? { ...item, quantity: item.quantity + 1 } : item)
        setCartItems(newCart)
    }
    //disminuir
    const decreQuantity = (productId) => {
        const newCart = cartItems.map(item => item.id === productId
            ? { ...item, quantity: item.quantity - 1 } : item)

        const finalCart = newCart.filter(item => item.quantity > 0)
        setCartItems(finalCart)
    }
    //Limpiar TODO
    const clearCart = () => {
        setCartItems([]);
    };




    return (
        <CartContext.Provider value={{
            cartItems,clearCart, addToCart, increQuantity, decreQuantity, removeItem
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);

