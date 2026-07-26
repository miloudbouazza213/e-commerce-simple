import { useEffect, useState, useContext } from 'react';
import { CartContext } from '../context/CartContext';

// Page panier simple 
export default function Panier() {
    const { cart, totalPrice, clearCart,updateQuantity,removeFromCart } = useContext(CartContext);



    return (
        <div className="container mx-auto p-4">
            <h1>Mon panier</h1>
            {cart.length === 0 ? (
                <div>Votre panier est vide.</div>
            ) : (
                <>

                    <div>
                        {cart.map((item) => (
                            <div key={item.id} className="flex justify-between items-center p-2 border-b">
                                <div className="flex items-center gap-4">
                                    <img className="w-32 h-32 object-cover" src={item.images} alt={item.name} />
                                    <div className="flex flex-col  gap-4">
                                        <p>{item.title}</p>
                                        <p>{item.price.toFixed(2)} €</p>
                                    </div>
                                </div>

                                <div>
                                    <span>quantité: 
                                        <input className="border rounded w-10 text-center" type="number" min="1" value={item.quantity} onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))} /></span>
                                <button className="ml-4 bg-red-500 text-white px-2 py-1 rounded" onClick={() => removeFromCart(item.id)}>Supprimer</button>
                                </div>
                            </div>
                        ))}
                        <div>Total: <strong>{totalPrice} €</strong></div>
                        <div>
                            <button onClick={clearCart} >Vider le panier</button>
                            <button onClick={() => alert('Procéder au paiement...')}>Commander</button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}


