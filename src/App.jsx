import { Routes, Route} from 'react-router-dom'
import Home from './pages/Home.jsx'
import Auth from './pages/Auth.jsx'
import Checkout from './pages/Checkout.jsx'
import ProductDetails from './pages/ProductDetails.jsx'
import './App.css'
import Navbar from './components/Navbar.jsx'
import AuthProvider from './context/AuthContext.jsx'

function App() {
  return (
    <AuthProvider>{/* this is the context provider, we will implement this later */}
      <div className="app">
        <Navbar />
        <Routes> // this is for routing to different pages, we will implement react-router-dom for this
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/products/:id" element={<ProductDetails />} />
        </Routes>
      </div>
    </AuthProvider>
  )
}

export default App
