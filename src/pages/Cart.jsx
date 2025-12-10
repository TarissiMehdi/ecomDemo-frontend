import { useCart } from '../CartContext';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
    const { cartItems, removeFromCart, clearCart } = useCart();
    const navigate = useNavigate();

    const total = cartItems.reduce((sum, item) => sum + item.price, 0);

    return (
        <div className="min-h-screen bg-gray-900 text-white p-4 font-sans flex flex-col items-center">
            <div className="w-full max-w-4xl">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold">Your Cart</h1>
                    <button onClick={() => navigate('/')} className="text-indigo-400 hover:text-white transition-colors">Back to Market</button>
                </div>

                {cartItems.length === 0 ? (
                    <div className="text-center py-20 bg-gray-800 rounded-xl">
                        <p className="text-gray-400 text-lg">Your cart is empty.</p>
                        <button onClick={() => navigate('/')} className="mt-4 px-6 py-2 bg-indigo-600 rounded-lg hover:bg-indigo-500">Go Shopping</button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {cartItems.map((item, index) => (
                            <div key={index} className="bg-gray-800 p-4 rounded-xl flex justify-between items-center shadow-md">
                                <div className="flex items-center space-x-4">
                                    <div className="h-16 w-16 bg-gray-700 rounded-lg overflow-hidden">
                                        {item.imageUrl ? <img src={item.imageUrl} className="h-full w-full object-cover" /> : <span className="text-2xl flex items-center justify-center h-full">📦</span>}
                                    </div>
                                    <div>
                                        <h3 className="font-bold">{item.name}</h3>
                                        <p className="text-gray-400">${item.price.toFixed(2)}</p>
                                    </div>
                                </div>
                                <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-300 text-sm">Remove</button>
                            </div>
                        ))}

                        <div className="bg-gray-800 p-6 rounded-xl mt-8 shadow-xl border-t border-gray-700">
                            <div className="flex justify-between items-center text-xl font-bold mb-6">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                            <button
                                onClick={() => navigate('/checkout')}
                                className="w-full py-4 bg-green-600 hover:bg-green-500 rounded-lg font-bold text-lg shadow-lg active:scale-95 transition-all"
                            >
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
