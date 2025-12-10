import { useState } from 'react';
import { useAuth } from '../AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Register() {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', address: '' });
    const { login } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:8080/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            if (!response.ok) throw new Error('Registration failed');
            const data = await response.json();
            login(data);
            navigate('/');
        } catch (err) {
            setError('Registration failed. Email might be in use.');
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
            <div className="bg-gray-800 p-8 rounded-xl shadow-2xl w-full max-w-md border border-gray-700">
                <h2 className="text-3xl font-bold text-white mb-6 text-center">Create Account</h2>
                {error && <div className="bg-red-500/10 text-red-500 p-3 rounded mb-4 text-center">{error}</div>}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-gray-400 mb-1">Full Name</label>
                        <input type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full bg-gray-700 text-white rounded p-2 focus:ring-2 focus:ring-indigo-500 border border-gray-600" required />
                    </div>
                    <div>
                        <label className="block text-gray-400 mb-1">Email</label>
                        <input type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} className="w-full bg-gray-700 text-white rounded p-2 focus:ring-2 focus:ring-indigo-500 border border-gray-600" required />
                    </div>
                    <div>
                        <label className="block text-gray-400 mb-1">Password</label>
                        <input type="password" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} className="w-full bg-gray-700 text-white rounded p-2 focus:ring-2 focus:ring-indigo-500 border border-gray-600" required />
                    </div>
                    <div>
                        <label className="block text-gray-400 mb-1">Address</label>
                        <input type="text" value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} className="w-full bg-gray-700 text-white rounded p-2 focus:ring-2 focus:ring-indigo-500 border border-gray-600" required />
                    </div>
                    <button type="submit" className="w-full bg-green-600 hover:bg-green-500 text-white py-2 rounded-lg font-bold transition-colors">Register</button>
                </form>
                <p className="mt-4 text-center text-gray-400 text-sm">
                    Already have an account? <span className="text-indigo-400 cursor-pointer hover:underline" onClick={() => navigate('/login')}>Login</span>
                </p>
            </div>
        </div>
    );
}
