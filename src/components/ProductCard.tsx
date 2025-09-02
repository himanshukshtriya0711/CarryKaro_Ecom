import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Leaf, QrCode } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  viewMode?: 'grid' | 'list';
}

const ProductCard: React.FC<ProductCardProps> = ({ product, viewMode = 'grid' }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
  };

  if (viewMode === 'list') {
    return (
      <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 p-6">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="md:w-48 flex-shrink-0">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover rounded-lg"
            />
          </div>
          
          <div className="flex-1 space-y-4">
            <div>
              <Link to={`/product/${product.id}`} className="hover:text-green-600 transition-colors">
                <h3 className="text-xl font-semibold text-gray-800">{product.name}</h3>
              </Link>
              <p className="text-gray-600 mt-2">{product.description}</p>
            </div>

            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <Leaf className="w-4 h-4 text-green-500" />
                <span>Eco-Friendly</span>
              </div>
              <div className="flex items-center space-x-1">
                <QrCode className="w-4 h-4 text-blue-500" />
                <span>QR Enabled</span>
              </div>
              <span className="font-medium">Capacity: {product.capacity}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <div className="flex text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
                </div>
                <div className="text-2xl font-bold text-green-600">₹{product.price}</div>
              </div>

              <button
                onClick={handleAddToCart}
                className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-all duration-300 flex items-center space-x-2 group"
              >
                <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 group overflow-hidden">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.isSponsored && (
          <div className="absolute top-2 right-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
            Sponsored
          </div>
        )}
        <div className="absolute top-2 left-2 flex space-x-1">
          <div className="bg-green-600 text-white text-xs px-2 py-1 rounded flex items-center space-x-1">
            <Leaf className="w-3 h-3" />
            <span>Eco</span>
          </div>
          <div className="bg-blue-600 text-white text-xs px-2 py-1 rounded flex items-center space-x-1">
            <QrCode className="w-3 h-3" />
            <span>QR</span>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div>
          <Link to={`/product/${product.id}`} className="hover:text-green-600 transition-colors">
            <h3 className="font-semibold text-gray-800 text-lg">{product.name}</h3>
          </Link>
          <p className="text-gray-600 text-sm mt-1 line-clamp-2">{product.description}</p>
        </div>

        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <span className="font-medium">Capacity: {product.capacity}</span>
        </div>

        <div className="flex items-center space-x-2">
          <div className="flex text-yellow-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} />
            ))}
          </div>
          <span className="text-sm text-gray-500">({product.reviews})</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-green-600">₹{product.price}</div>
          <button
            onClick={handleAddToCart}
            className="bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 transition-all duration-300 group"
          >
            <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;