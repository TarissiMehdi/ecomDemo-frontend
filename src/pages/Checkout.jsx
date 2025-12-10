import { useState } from 'react';
import { useCart } from '../CartContext';
import { useAuth } from '../AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
    const { cartItems, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const total = cartItems.reduce((sum, item) => sum + item.price, 0);

    const handlePlaceOrder = async () => {
        setLoading(true);
        setError(null);

        // Group items by ID to count quantity
        const itemsMap = {};
        cartItems.forEach(item => {
            if (itemsMap[item.id]) {
                itemsMap[item.id]++;
            } else {
                itemsMap[item.id] = 1;
            }
        });

        const orderItems = Object.keys(itemsMap).map(productId => ({
            productId: parseInt(productId),
            quantity: itemsMap[productId]
        }));

        const orderRequest = {
            customerId: user.id,
            items: orderItems
        };

        try {
            const response = await fetch('http://localhost:8080/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderRequest),
            });

            if (!response.ok) {
                throw new Error('Failed to place order');
            }

            alert('Order placed successfully!');
            clearCart();
            navigate('/'); // Ideally navigate to an Order Success or Profile page
        } catch (err) {
            console.error(err);
            setError('Failed to place order. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (cartItems.length === 0) {
        return <div className="min-h-screen bg-gray-900 text-white flex justify-center items-center">Cart is empty</div>;
    }

    return (
        <div className="min-h-screen bg-gray-900 text-white p-4 font-sans flex flex-col items-center">
            <div className="w-full max-w-2xl bg-gray-800 p-8 rounded-xl shadow-2xl border border-gray-700 mt-10">
                <h1 className="text-3xl font-bold mb-6">Checkout</h1>

                <div className="mb-6 border-b border-gray-700 pb-4">
                    <h2 className="text-xl font-semibold mb-2">Shipping Address</h2>
                    <p className="text-gray-400">{user.address || 'No address provided.'}</p>
                </div>

                <div className="mb-6 border-b border-gray-700 pb-4">
                    <h2 className="text-xl font-semibold mb-2">Order Summary</h2>
                    <ul className="space-y-2">
                        {cartItems.map((item, index) => (
                            <li key={index} className="flex justify-between text-gray-300">
                                <span>{item.name}</span>
                                <span>${item.price.toFixed(2)}</span>
                            </li>
                        ))}
                    </ul>
                    <div className="flex justify-between text-xl font-bold mt-4 pt-2 border-t border-gray-700">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                </div>

                {error && <div className="bg-red-500/10 text-red-500 p-3 rounded mb-4 text-center">{error}</div>}

                <button
                    onClick={handlePlaceOrder}
                    disabled={loading}
                    className={`w-full py-3 rounded-lg font-bold text-lg shadow-lg transition-all ${loading ? 'bg-gray-600 cursor-not-allowed' : 'bg-green-600 hover:bg-green-500 active:scale-95'}`}
                >
                    {loading ? 'Processing...' : 'Place Order'}
                </button>

                <button onClick={() => navigate('/cart')} className="w-full mt-4 text-gray-400 hover:text-white text-sm">Cancel</button>

            </div>
        </div>
    );
}
