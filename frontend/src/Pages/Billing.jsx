import React, { useState } from "react";
import {
  HiMagnifyingGlass,
  HiTrash,
  HiPlus,
  HiMinus,
  HiShoppingCart,
  HiCheckCircle,
} from "react-icons/hi2";

const Billing = () => {
  // Dummy product data for the billing section
  const [products] = useState([
    {
      id: 1,
      name: "Shimano Hydraulic Disc Brake",
      price: 120.0,
      stock: 45,
      category: "Brakes",
    },
    {
      id: 2,
      name: "Carbon Fiber Handlebar",
      price: 85.5,
      stock: 12,
      category: "Handlebars",
    },
    {
      id: 3,
      name: 'Mountain Bike Tire 29"',
      price: 45.0,
      stock: 5,
      category: "Tires",
    },
    {
      id: 4,
      name: "KMC 11-Speed Chain",
      price: 35.0,
      stock: 88,
      category: "Chains",
    },
    {
      id: 5,
      name: "LED Headlight",
      price: 25.0,
      stock: 30,
      category: "Lighting",
    },
    {
      id: 6,
      name: "Bike Pump",
      price: 15.0,
      stock: 20,
      category: "Accessories",
    },
  ]);

  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  // Filter products based on search
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Add item to cart
  const addToCart = (product) => {
    const existingItem = cart.find((item) => item.id === product.id);
    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // Remove item from cart
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Update quantity
  const updateQuantity = (id, change) => {
    setCart(
      cart.map((item) => {
        if (item.id === id) {
          const newQuantity = Math.max(1, item.quantity + change);
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  };

  // Calculate total
  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    if (cart.length === 0) return;
    alert(`Sale processed successfully! Total: $${totalAmount.toFixed(2)}`);
    setCart([]);
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-gray-50 overflow-hidden">
      {/* Left Side: Product List */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Billing & POS
          </h1>
          <div className="relative">
            <HiMagnifyingGlass className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-medium text-gray-900">{product.name}</h3>
                <p className="text-sm text-gray-500">{product.category}</p>
                <p className="text-lg font-bold text-indigo-600 mt-2">
                  ${product.price.toFixed(2)}
                </p>
              </div>
              <button
                onClick={() => addToCart(product)}
                className="mt-4 w-full flex items-center justify-center px-4 py-2 bg-indigo-50 text-indigo-700 rounded-md hover:bg-indigo-100 transition-colors font-medium"
              >
                <HiPlus className="w-4 h-4 mr-2" /> Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Right Side: Cart */}
      <div className="w-96 bg-white border-l border-gray-200 flex flex-col h-full">
        <div className="p-4 border-b border-gray-200 bg-gray-50">
          <h2 className="text-lg font-semibold text-gray-800 flex items-center">
            <HiShoppingCart className="mr-2" /> Current Order
          </h2>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center text-gray-500 mt-10">
              <p>Cart is empty</p>
              <p className="text-sm">Select products to start a sale</p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center bg-gray-50 p-3 rounded-lg"
              >
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-gray-900 line-clamp-1">
                    {item.name}
                  </h4>
                  <p className="text-xs text-gray-500">
                    ${item.price.toFixed(2)} x {item.quantity}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="p-1 hover:bg-gray-200 rounded"
                  >
                    <HiMinus className="w-4 h-4 text-gray-600" />
                  </button>
                  <span className="text-sm font-medium w-4 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="p-1 hover:bg-gray-200 rounded"
                  >
                    <HiPlus className="w-4 h-4 text-gray-600" />
                  </button>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-1 hover:bg-red-100 rounded ml-1"
                  >
                    <HiTrash className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-600">Total Amount</span>
            <span className="text-2xl font-bold text-gray-900">
              ${totalAmount.toFixed(2)}
            </span>
          </div>
          <button
            onClick={handleCheckout}
            disabled={cart.length === 0}
            className="w-full py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            <HiCheckCircle className="w-5 h-5 mr-2" /> Process Sale
          </button>
        </div>
      </div>
    </div>
  );
};

export default Billing;
