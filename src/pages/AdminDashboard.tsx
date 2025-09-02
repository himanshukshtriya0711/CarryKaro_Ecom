import React, { useState } from 'react';
import { BarChart3, Users, Package, DollarSign, TrendingUp, Calendar } from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { label: 'Total Revenue', value: '₹2,45,680', change: '+12.5%', icon: DollarSign, color: 'green' },
    { label: 'Orders', value: '1,234', change: '+8.2%', icon: Package, color: 'blue' },
    { label: 'Customers', value: '856', change: '+15.1%', icon: Users, color: 'purple' },
    { label: 'Conversion Rate', value: '3.2%', change: '+0.8%', icon: TrendingUp, color: 'orange' }
  ];

  const recentOrders = [
    { id: 'ORD-001', customer: 'Priya Sharma', amount: '₹180', status: 'Delivered', date: '2025-01-10' },
    { id: 'ORD-002', customer: 'Rajesh Kumar', amount: '₹120', status: 'Shipped', date: '2025-01-09' },
    { id: 'ORD-003', customer: 'Anita Desai', amount: '₹95', status: 'Processing', date: '2025-01-09' },
    { id: 'ORD-004', customer: 'Vikram Singh', amount: '₹240', status: 'Confirmed', date: '2025-01-08' }
  ];

  const getStatColor = (color: string) => {
    const colors = {
      green: 'bg-green-100 text-green-600',
      blue: 'bg-blue-100 text-blue-600',
      purple: 'bg-purple-100 text-purple-600',
      orange: 'bg-orange-100 text-orange-600'
    };
    return colors[color as keyof typeof colors] || colors.green;
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'delivered':
        return 'text-green-600 bg-green-100';
      case 'shipped':
        return 'text-blue-600 bg-blue-100';
      case 'processing':
        return 'text-yellow-600 bg-yellow-100';
      case 'confirmed':
        return 'text-purple-600 bg-purple-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
        <div className="flex items-center space-x-2 text-gray-600">
          <Calendar className="w-5 h-5" />
          <span>Last updated: Just now</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getStatColor(stat.color)}`}>
                  <IconComponent className="w-6 h-6" />
                </div>
              </div>
              <div className="flex items-center mt-4">
                <span className="text-sm text-green-600 font-medium">{stat.change}</span>
                <span className="text-sm text-gray-500 ml-2">from last month</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Orders */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Recent Orders</h2>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <div className="font-semibold text-gray-800">{order.id}</div>
                  <div className="text-sm text-gray-600">{order.customer}</div>
                  <div className="text-sm text-gray-500">{order.date}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-gray-800">{order.amount}</div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sales Chart Placeholder */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Sales Overview</h2>
          <div className="flex items-center justify-center h-64 bg-gray-50 rounded-lg">
            <div className="text-center text-gray-500">
              <BarChart3 className="w-16 h-16 mx-auto mb-4" />
              <p>Sales chart visualization</p>
              <p className="text-sm">Integration with Chart.js coming soon</p>
            </div>
          </div>
        </div>
      </div>

      {/* Product Management */}
      <div className="mt-8 bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="bg-green-600 text-white py-4 rounded-lg hover:bg-green-700 transition-colors font-medium">
            Add New Product
          </button>
          <button className="border border-gray-300 text-gray-700 py-4 rounded-lg hover:bg-gray-50 transition-colors font-medium">
            Manage Inventory
          </button>
          <button className="border border-gray-300 text-gray-700 py-4 rounded-lg hover:bg-gray-50 transition-colors font-medium">
            Export Reports
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;