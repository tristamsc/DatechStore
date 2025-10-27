import React, { useState } from 'react'
import { Header } from '../../components/Header'
import Footer from '../../components/Footer'
import './cart.css'
import { useCart } from '../../context/CartContext';

export const Cart = ({ product }) => {

  const { cartItems, addToCart, increQuantity, decreQuantity, removeItem, clearCart } = useCart();



  const calculateSubtotal = () => {
    const sub = cartItems.reduce((acc, cartItem) => {
      const price = cartItem.originalPrice || 0;
      const quantity = cartItem.quantity || 0;
      return acc + (price * quantity);
    }, 0); 
    
    return sub.toFixed(2);
  }
  const calculateDisc = () =>{
    const desc = cartItems.reduce((acc, cartItem)=>{
      const disc = cartItem.originalPrice || 0;
      const price = cartItem.price ||0;
      const quantity = cartItem.quantity || 0;
      return acc + ((disc - price) * quantity);
    }, 0)
    return desc.toFixed(2)
  }

  const calculateTotal = () => {
    const subtotalValue = parseFloat(calculateSubtotal());
    const discountValue = parseFloat(calculateDisc());
  
    const total = subtotalValue - discountValue;
    return total.toFixed(2); 
  };


  return (
    <>
      <Header />
      <main className='container'>
        <div className=''>
          <h2 className='title'>Carrito de <span>Compras</span></h2>
          <p className='text'>Disfruta de tus productos</p>
        </div>

        <section className='cart-section'>
          <article className='cart-items-container'>

            {cartItems.length === 0 ? (
              <div className='empty-cart-message'>
                <h2 style={{margin:'30px', }}>Tu carrito está vacío</h2>
                <p>Explora nuestra tienda para encontrar algo increíble.</p>
              </div>
            ) :
            (cartItems.map(cartItem => (
              <div key={cartItem.id} className='target-product-item'>
                <div className='cart-itemn-container'>
                  <div className='cart-img-container'>
                    <img src={cartItem.image} alt="" />
                  </div>
                  <div className='dates-content'>
                    <h3>{cartItem.name}</h3>
                    <p>{cartItem.category}</p>
                    <div>
                      {cartItem.specs.map((spec, index) => (
                        <span key={index} className='spec-item text'>{spec}</span>
                      ))}
                    </div>
                  </div>
                  <div className='item-details-container'>
                    <div className='count-button'>
                      <button onClick={() => decreQuantity(cartItem.id)}><svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14" />
                      </svg>
                      </button>
                      <span>{cartItem.quantity}</span>
                      <button onClick={() => increQuantity(cartItem.id)}><svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14m-7 7V5" />
                      </svg>
                      </button>
                    </div>
                    <span>Total</span>
                    <p>{`S/. ${(cartItem.originalPrice) * (cartItem.quantity)}`}</p>
                    <h3 className=''>{`S/. ${(cartItem.price) * (cartItem.quantity)}`}</h3>

                    <button onClick={() => removeItem(cartItem.id)} className='delete-item'>
                      <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="m6 6 12 12m3-6a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            )))}
          </article>
          <article className='cart-action-container'>
            <div className='resumen-cont'>
              <h3>Resumen de Compra</h3>
              <div>
                <span>Subtotal</span>
                <span>{`S/. ${calculateSubtotal()}`}</span>
              </div>
              <div style={{color:'#4bff5d'}}>
                <span>Descuento</span>
                <span>{`-S/. ${calculateDisc()}`}</span>
              </div>
              <div>
                <span>Total</span>
                <span>{`S/. ${calculateTotal()}`}</span>
              </div>
              <button onClick={() =>{
                alert("Compra exitosa");
                clearCart()
                }} className='cart-button-container'>Proceder Pago</button>
            </div>
          </article>
        </section>
      </main>
      <Footer />
    </>
  )
}
