import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext';
import { CartProvider, useCart } from './CartContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Profile from './pages/Profile';

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

function Market() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { user, logout } = useAuth();
  const { addToCart, cartItems } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:8080/api/products/all')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching data:", err);
        setError("Failed to connect to backend");
        setLoading(false);
      });
  }, [])

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4 font-sans max-w-7xl mx-auto">
      <div className="w-full relative">
        <div className="flex justify-between items-center bg-gray-800 p-4 rounded-xl mb-8 border border-gray-700 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500">DemoStore</div>
            <div className='text-gray-400 text-sm'>|</div>
            <div className='text-gray-300'>Welcome, <span className='font-semibold text-white'>{user?.name}</span></div>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/profile')} className="text-sm text-gray-400 hover:text-white transition-colors">Profile</button>
            <button onClick={logout} className="text-sm text-gray-400 hover:text-white transition-colors">Logout</button>
            <div onClick={() => navigate('/cart')} className="bg-indigo-600 rounded-full px-4 py-2 flex items-center space-x-2 shadow-lg cursor-pointer hover:bg-indigo-500 transition-colors">
              <span>🛒</span>
              <span className="font-bold">{cartItems.length}</span>
            </div>
          </div>
        </div>

        <header className="mb-10 text-center">
          <div className="uppercase tracking-wide text-xs text-indigo-500 font-bold mb-2">Full Stack Demo</div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">Premium Products</h1>
          <p className="mt-3 text-lg text-gray-400">Fetched dynamically from Spring Boot Backend</p>
        </header>

        {loading && (
          <div className="flex justify-center p-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
          </div>
        )}

        {error && (
          <div className="bg-red-900/50 border border-red-500/50 text-red-200 px-6 py-4 rounded-xl text-center">
            <p className="font-semibold">{error}</p>
            <p className="text-sm mt-1 text-red-300">Ensure the backend is running on port 8080.</p>
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
            {products.map((product) => (
              <div key={product.id} className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 group border border-gray-700 hover:border-indigo-500/50">
                <div className="h-48 bg-gray-800 flex items-center justify-center group-hover:opacity-75 transition-opacity duration-300 relative">
                  {product.imageUrl ? (
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-4xl">📦</span>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">{product.name}</h3>
                    <p className="text-gray-400 text-sm mt-1 line-clamp-2">{product.description}</p>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-2xl font-bold text-white">${product.price.toFixed(2)}</span>
                    <button
                      onClick={() => addToCart(product)}
                      className="px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-500/30 active:scale-95 transform duration-100 cursor-pointer"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
            <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/" element={<ProtectedRoute><Market /></ProtectedRoute>} />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App
