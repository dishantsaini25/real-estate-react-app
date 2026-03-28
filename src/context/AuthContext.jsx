import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check for existing session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('dreamEstateUser');
    const storedToken = localStorage.getItem('dreamEstateToken');
    
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  // Login function
  const login = async (email, password) => {
    setError(null);
    setLoading(true);
    
    try {
      // Simulate API call - Replace with actual API endpoint
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Demo credentials (for testing only)
      const demoUsers = {
        'user@dreamestate.com': { 
          id: 1, 
          name: 'Demo User', 
          email: 'user@dreamestate.com', 
          role: 'user',
          phone: '+91 98765 43210',
          avatar: 'https://randomuser.me/api/portraits/men/1.jpg'
        },
        'admin@dreamestate.com': { 
          id: 2, 
          name: 'Admin User', 
          email: 'admin@dreamestate.com', 
          role: 'admin',
          phone: '+91 98765 43211',
          avatar: 'https://randomuser.me/api/portraits/men/2.jpg'
        }
      };
      
      // Check if user exists
      if (demoUsers[email] && password === 'password123') {
        const userData = demoUsers[email];
        const token = `mock-jwt-token-${Date.now()}`;
        
        localStorage.setItem('dreamEstateUser', JSON.stringify(userData));
        localStorage.setItem('dreamEstateToken', token);
        
        setUser(userData);
        setLoading(false);
        return { success: true, user: userData };
      } else {
        throw new Error('Invalid email or password');
      }
    } catch (err) {
      setError(err.message);
      setLoading(false);
      return { success: false, error: err.message };
    }
  };

  // Register function
  const register = async (userData) => {
    setError(null);
    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Create new user
      const newUser = {
        id: Date.now(),
        name: userData.fullName,
        email: userData.email,
        phone: userData.phone,
        role: 'user',
        avatar: `https://ui-avatars.com/api/?background=FF3C5F&color=fff&name=${userData.fullName.charAt(0)}`,
        createdAt: new Date().toISOString()
      };
      
      const token = `mock-jwt-token-${Date.now()}`;
      
      localStorage.setItem('dreamEstateUser', JSON.stringify(newUser));
      localStorage.setItem('dreamEstateToken', token);
      
      setUser(newUser);
      setLoading(false);
      return { success: true, user: newUser };
    } catch (err) {
      setError(err.message);
      setLoading(false);
      return { success: false, error: err.message };
    }
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('dreamEstateUser');
    localStorage.removeItem('dreamEstateToken');
    setUser(null);
    setError(null);
  };

  // Update user profile
  const updateProfile = async (updatedData) => {
    setLoading(true);
    try {
      const updatedUser = { ...user, ...updatedData };
      localStorage.setItem('dreamEstateUser', JSON.stringify(updatedUser));
      setUser(updatedUser);
      setLoading(false);
      return { success: true };
    } catch (err) {
      setError(err.message);
      setLoading(false);
      return { success: false, error: err.message };
    }
  };

  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin'
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};