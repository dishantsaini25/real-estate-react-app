import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Profile = () => {
  const { user, updateProfile, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    
    const result = await updateProfile({
      name: formData.name,
      phone: formData.phone
    });
    
    if (result.success) {
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      setIsEditing(false);
    } else {
      setMessage({ type: 'error', text: result.error });
    }
    setLoading(false);
  };

  const stats = [
    { label: 'Properties Viewed', value: '24', icon: '👁️' },
    { label: 'Saved Properties', value: '8', icon: '❤️' },
    { label: 'Inquiries Sent', value: '12', icon: '📧' },
    { label: 'Member Since', value: new Date().getFullYear(), icon: '📅' },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[40vh] flex items-center text-white pt-20">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg')" }}></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/60"></div>
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">My Profile</h1>
          <p className="text-lg text-white/90">Manage your account and preferences</p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Profile Header */}
            <div className="bg-white rounded-2xl shadow-md overflow-hidden mb-6">
              <div className="bg-gradient-to-r from-[#FF3C5F] to-[#FF6B8A] h-24"></div>
              <div className="px-6 pb-6">
                <div className="flex flex-col md:flex-row items-center gap-6 -mt-12">
                  <div className="relative">
                    <img 
                      src={user?.avatar || `https://ui-avatars.com/api/?background=FF3C5F&color=fff&size=120&name=${user?.name?.charAt(0)}`}
                      alt={user?.name}
                      className="w-28 h-28 rounded-full border-4 border-white shadow-lg object-cover"
                    />
                    <button className="absolute bottom-0 right-0 bg-white rounded-full p-1 shadow-md hover:bg-gray-100">
                      📷
                    </button>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h2 className="text-2xl font-bold text-gray-800">{user?.name}</h2>
                    <p className="text-gray-500">{user?.email}</p>
                    <p className="text-gray-500 text-sm">{user?.phone || 'Add phone number'}</p>
                    <span className="inline-block mt-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                      {user?.role === 'admin' ? 'Admin Account' : 'Verified Member'}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setIsEditing(!isEditing)}
                      className="px-4 py-2 border-2 border-[#FF3C5F] text-[#FF3C5F] rounded-lg text-sm font-semibold hover:bg-[#FF3C5F] hover:text-white transition"
                    >
                      {isEditing ? 'Cancel' : 'Edit Profile'}
                    </button>
                    <button 
                      onClick={logout}
                      className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm font-semibold hover:bg-red-600 transition"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Message Alert */}
            {message && (
              <div className={`mb-4 p-3 rounded-lg ${
                message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              }`}>
                {message.text}
              </div>
            )}

            {/* Edit Profile Form */}
            {isEditing && (
              <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Edit Profile</h3>
                <form onSubmit={handleSubmit}>
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF3C5F]"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        disabled
                        className="w-full px-4 py-2 border rounded-lg bg-gray-100 cursor-not-allowed"
                      />
                      <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF3C5F]"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-[#FF3C5F] text-white px-6 py-2 rounded-lg font-semibold hover:bg-opacity-90 transition disabled:opacity-50"
                  >
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                </form>
              </div>
            )}

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white rounded-xl p-4 text-center shadow-md hover:shadow-lg transition">
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <div className="text-2xl font-bold text-[#FF3C5F]">{stat.value}</div>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {[
                  { action: 'Viewed luxury apartment in Jaipur', date: '2 hours ago', icon: '👁️' },
                  { action: 'Saved villa in Gurgaon', date: 'Yesterday', icon: '❤️' },
                  { action: 'Sent inquiry about office space', date: '3 days ago', icon: '📧' },
                ].map((activity, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-xl">{activity.icon}</div>
                    <div className="flex-1">
                      <p className="text-gray-800 text-sm">{activity.action}</p>
                      <p className="text-gray-400 text-xs">{activity.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Profile;