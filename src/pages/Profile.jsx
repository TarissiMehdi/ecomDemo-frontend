import { useState, useEffect } from 'react';
import { useAuth } from '../AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
    const { user, logout } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            fetch(`http://localhost:8080/api/orders/customer/${user.id}`)
                .then(res => res.json())
                .then(data => {
                    setOrders(data);
                    setLoading(false);
                })
                .catch(err => {
                    console.error("Failed to fetch orders", err);
                    setLoading(false);
                });
        }
    }, [user]);

    return (
        <div className="min-h-screen bg-gray-900 text-white p-4 font-sans flex flex-col items-center">
            <div className="w-full max-w-4xl mt-10">
                <div className="flex justify-between items-center mb-8 border-b border-gray-700 pb-4">
                    <div>
                        <h1 className="text-3xl font-bold">My Profile</h1>
                        <p className="text-gray-400 mt-1">{user?.name} ({user?.email})</p>
                        <p className="text-gray-500 text-sm">{user?.address}</p>
                    </div>
                    <div className="flex gap-4">
                        <button onClick={() => navigate('/')} className="text-indigo-400 hover:text-white transition-colors">Market</button>
                        <button onClick={logout} className="text-red-400 hover:text-red-300 transition-colors">Logout</button>
                    </div>
                </div>

                <h2 className="text-2xl font-semibold mb-6">Order History</h2>

                {loading ? (
                    <div className="flex justify-center p-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-500"></div>
                    </div>
                ) : orders.length === 0 ? (
                    <div className="bg-gray-800 p-8 rounded-xl text-center shadow-lg">
                        <p className="text-gray-400 text-lg">You haven't placed any orders yet.</p>
                        <button onClick={() => navigate('/')} className="mt-4 px-6 py-2 bg-indigo-600 rounded-lg hover:bg-indigo-500 transition-colors">Start Shopping</button>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div key={order.id} className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 flex justify-between items-center">
                                <div>
                                    <p className="text-gray-400 text-sm mb-1">Order #{order.id}</p>
                                    <p className="text-xl font-bold text-white">${order.totalAmount.toFixed(2)}</p>
                                    <div className="mt-2">
                                        <span className={`px-2 py-1 rounded text-xs font-bold ${order.status === 'COMPLETED' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                                            {order.status}
                                        </span>
                                    </div>
                                </div>
                                {/* Expandable details could go here */}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
