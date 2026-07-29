import { useEffect, useState } from "react";
import { db } from "../data/db";

const useCart = () => {

    const initialCart = () => {
        const localStorageCart = localStorage.getItem("cart")
        return localStorageCart ? JSON.parse(localStorageCart) : []
    }

    const data = db;
    const [cart, setCart] = useState(initialCart)

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart))
    }, [cart])


    const addToCart = (item) => {
        const itemExist = cart.findIndex(automovil => automovil.id === item.id)

        if (itemExist >= 0) {
            const updatedCart = [...cart]
            updatedCart[itemExist].quantity++
            setCart(updatedCart)
        } else {
            setCart([...cart, { ...item, quantity: 1 }])
        }
    }

    const removeFromCart = (id) => {
        setCart(cart.filter(item => item.id !== id))
    }

    const decreaseQuantity = (id) => {
        const updatedCart = cart.map(item => {
            if (item.id === id && item.quantity > 1) {
                return { ...item, quantity: item.quantity - 1 }
            }
            return item
        })
        setCart(updatedCart)
    }

    const clearCart = () => {
        setCart([])
    }

    const increaseQuantity = (id) => {
        const updatedCart = cart.map(item => {
            if (item.id === id) {
                return { ...item, quantity: item.quantity + 1 }
            }
            return item
        })
        setCart(updatedCart)
    }

    const cartTotal = cart.reduce((total, { quantity, price }) => {
        return total + (quantity * price)
    }, 0);


    return {
        data,
        cart,
        addToCart,
        removeFromCart,
        decreaseQuantity,
        clearCart,
        increaseQuantity,
        cartTotal
    }
}

export default useCart