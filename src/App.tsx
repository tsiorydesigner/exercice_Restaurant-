import React, { useState } from 'react';
import { Calendar, Clock, Users, Menu, Home, ShoppingCart, Settings } from 'lucide-react';

interface MenuItem {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
}

interface Reservation {
  id: number;
  name: string;
  date: string;
  time: string;
  guests: number;
  phone: string;
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'menu' | 'reservations' | 'orders'>('home');
  
  const [menuItems] = useState<MenuItem[]>([
    { id: 1, name: 'Burger Deluxe', price: 15.99, category: 'Main', description: 'Juicy beef patty with fresh vegetables' },
    { id: 2, name: 'Caesar Salad', price: 12.99, category: 'Salad', description: 'Crisp romaine lettuce with parmesan' },
    { id: 3, name: 'Grilled Salmon', price: 24.99, category: 'Main', description: 'Fresh Atlantic salmon with herbs' },
    { id: 4, name: 'Chocolate Cake', price: 8.99, category: 'Dessert', description: 'Rich chocolate layer cake' },
  ]);

  const [reservations, setReservations] = useState<Reservation[]>([
    { id: 1, name: 'John Doe', date: '2026-03-31', time: '19:00', guests: 4, phone: '555-0123' },
    { id: 2, name: 'Jane Smith', date: '2026-04-01', time: '20:00', guests: 2, phone: '555-0124' },
  ]);

  const [newReservation, setNewReservation] = useState({
    name: '',
    date: '',
    time: '',
    guests: 1,
    phone: ''
  });

  const handleAddReservation = () => {
    if (newReservation.name && newReservation.date && newReservation.time) {
      const reservation: Reservation = {
        id: reservations.length + 1,
        ...newReservation
      };
      setReservations([...reservations, reservation]);
      setNewReservation({ name: '', date: '', time: '', guests: 1, phone: '' });
    }
  };

  const renderHome = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-8 rounded-lg">
        <h1 className="text-4xl font-bold mb-4">Restaurant 2026</h1>
        <p className="text-xl">Modern Restaurant Management System</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Today's Reservations</h3>
            <Calendar className="w-6 h-6 text-primary-600" />
          </div>
          <p className="text-3xl font-bold text-primary-600">{reservations.length}</p>
          <p className="text-gray-600">Total bookings</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Menu Items</h3>
            <Menu className="w-6 h-6 text-primary-600" />
          </div>
          <p className="text-3xl font-bold text-primary-600">{menuItems.length}</p>
          <p className="text-gray-600">Available dishes</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Active Orders</h3>
            <Clock className="w-6 h-6 text-primary-600" />
          </div>
          <p className="text-3xl font-bold text-primary-600">0</p>
          <p className="text-gray-600">Currently processing</p>
        </div>
      </div>
    </div>
  );

  const renderMenu = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Menu Management</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {menuItems.map((item) => (
          <div key={item.id} className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-lg font-semibold">{item.name}</h3>
              <span className="bg-primary-100 text-primary-800 text-xs font-medium px-2.5 py-0.5 rounded">
                {item.category}
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-2">{item.description}</p>
            <p className="text-xl font-bold text-primary-600">${item.price.toFixed(2)}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderReservations = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Reservation Management</h2>
      
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <h3 className="text-lg font-semibold mb-4">Add New Reservation</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Customer Name"
            value={newReservation.name}
            onChange={(e) => setNewReservation({...newReservation, name: e.target.value})}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <input
            type="date"
            value={newReservation.date}
            onChange={(e) => setNewReservation({...newReservation, date: e.target.value})}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <input
            type="time"
            value={newReservation.time}
            onChange={(e) => setNewReservation({...newReservation, time: e.target.value})}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <input
            type="number"
            placeholder="Number of Guests"
            min="1"
            value={newReservation.guests}
            onChange={(e) => setNewReservation({...newReservation, guests: parseInt(e.target.value) || 1})}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            value={newReservation.phone}
            onChange={(e) => setNewReservation({...newReservation, phone: e.target.value})}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <button
            onClick={handleAddReservation}
            className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
          >
            Add Reservation
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Guests</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {reservations.map((reservation) => (
                <tr key={reservation.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{reservation.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{reservation.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{reservation.time}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{reservation.guests}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{reservation.phone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderOrders = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Order Management</h2>
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <p className="text-gray-600">Order management system coming soon...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-primary-600">Restaurant 2026</h1>
            </div>
            <div className="flex space-x-8">
              <button
                onClick={() => setActiveTab('home')}
                className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                  activeTab === 'home'
                    ? 'border-primary-500 text-gray-900'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Home className="w-4 h-4 mr-2" />
                Home
              </button>
              <button
                onClick={() => setActiveTab('menu')}
                className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                  activeTab === 'menu'
                    ? 'border-primary-500 text-gray-900'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Menu className="w-4 h-4 mr-2" />
                Menu
              </button>
              <button
                onClick={() => setActiveTab('reservations')}
                className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                  activeTab === 'reservations'
                    ? 'border-primary-500 text-gray-900'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Calendar className="w-4 h-4 mr-2" />
                Reservations
              </button>
              <button
                onClick={() => setActiveTab('orders')}
                className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                  activeTab === 'orders'
                    ? 'border-primary-500 text-gray-900'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Orders
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'home' && renderHome()}
        {activeTab === 'menu' && renderMenu()}
        {activeTab === 'reservations' && renderReservations()}
        {activeTab === 'orders' && renderOrders()}
      </main>
    </div>
  );
};

export default App;
