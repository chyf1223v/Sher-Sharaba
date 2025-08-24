import React, { useEffect, useState } from "react";
import { User, Mail, Shield, Clock, Edit, Save, X, AlertCircle, CheckCircle, Settings, Activity, Users, Database } from "lucide-react";

const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    username: '',
    email: ''
  });
  const [updateLoading, setUpdateLoading] = useState(false);

  // Get API URL from environment variable
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

  const fetchUserProfile = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const token = localStorage?.getItem("token");
      
      if (!token) {
        setError("No authentication token found");
        setLoading(false);
        return;
      }

      const response = await fetch(`${API_URL}/api/profile`, {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
      }

      const data = await response.json();

      if (data.success && data.user) {
        setUser(data.user);
        setEditForm({
          username: data.user.username,
          email: data.user.email
        });
      } else {
        setError("Failed to fetch user data - Invalid response format");
      }
    } catch (err) {
      console.error("Profile fetch error:", err);
      setError(err.message || "Failed to fetch profile");
    } finally {
      setLoading(false);
    }
  };

  const updateUserProfile = async () => {
    try {
      setUpdateLoading(true);
      const token = localStorage?.getItem("token");
      
      if (!token) {
        setError("No authentication token found");
        return;
      }

      const response = await fetch(`${API_URL}/api/profile`, {
        method: "PUT",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username: editForm.username,
          email: editForm.email
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
      }

      const data = await response.json();

      if (data.success && data.user) {
        setUser(data.user);
        setIsEditing(false);
        setError(null);
      } else {
        setError("Failed to update user data");
      }
    } catch (err) {
      console.error("Profile update error:", err);
      setError(err.message || "Failed to update profile");
    } finally {
      setUpdateLoading(false);
    }
  };

  const handleEditSubmit = () => {
    updateUserProfile();
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditForm({
      username: user.username,
      email: user.email
    });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getRoleBadgeColor = (role) => {
    switch (role?.toLowerCase()) {
      case 'admin':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'moderator':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'editor':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-green-100 text-green-800 border-green-200';
    }
  };

  const getAdminStats = () => {
    // Mock admin stats - replace with real API data
    return {
      totalUsers: 1247,
      activeUsers: 892,
      totalPosts: 5643,
      systemUptime: "99.9%"
    };
  };

  const isAdmin = user?.role?.toLowerCase() === 'admin';
  const adminStats = isAdmin ? getAdminStats() : null;

  useEffect(() => {
    fetchUserProfile();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Loading State */}
          {loading && (
            <div className="p-12 text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-500 mx-auto mb-6"></div>
              <p className="text-gray-600 text-lg">Loading profile data...</p>
            </div>
          )}

          {/* Error State */}
          {error && !loading && (
            <div className="p-12 text-center">
              <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-6" />
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Error Loading Profile</h2>
              <p className="text-red-600 mb-6 text-lg">{error}</p>
              <div className="space-x-4">
                <button
                  onClick={fetchUserProfile}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition-colors font-medium"
                >
                  Retry
                </button>
                <button
                  onClick={() => {
                    localStorage.removeItem('token');
                    window.location.reload();
                  }}
                  className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg transition-colors font-medium"
                >
                  Clear Token & Reload
                </button>
              </div>
            </div>
          )}

          {/* Success State */}
          {user && !loading && !error && (
            <>
              {/* Header */}
              <div className={`px-8 py-10 text-white ${isAdmin 
                ? 'bg-gradient-to-r from-red-500 via-red-600 to-red-700' 
                : 'bg-gradient-to-r from-blue-500 to-purple-600'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center backdrop-blur-sm">
                      {isAdmin ? (
                        <Settings className="w-10 h-10" />
                      ) : (
                        <User className="w-10 h-10" />
                      )}
                    </div>
                    <div>
                      <h1 className="text-3xl font-bold">{user.username}</h1>
                      <p className="text-lg opacity-90">{user.email}</p>
                      <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mt-2 ${getRoleBadgeColor(user.role)} border`}>
                        <Shield className="w-4 h-4 mr-1" />
                        {user.role?.toUpperCase()}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-300" />
                    <span className="text-lg font-medium">Profile Active</span>
                  </div>
                </div>
              </div>

              {/* Admin Dashboard Stats */}
              {isAdmin && adminStats && (
                <div className="px-8 py-6 bg-gray-50 border-b">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <Activity className="w-5 h-5 mr-2" />
                    Admin Dashboard Overview
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-white p-4 rounded-lg shadow-sm border">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-500">Total Users</p>
                          <p className="text-2xl font-bold text-blue-600">{adminStats.totalUsers}</p>
                        </div>
                        <Users className="w-8 h-8 text-blue-500" />
                      </div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm border">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-500">Active Users</p>
                          <p className="text-2xl font-bold text-green-600">{adminStats.activeUsers}</p>
                        </div>
                        <Activity className="w-8 h-8 text-green-500" />
                      </div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm border">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-500">Total Posts</p>
                          <p className="text-2xl font-bold text-purple-600">{adminStats.totalPosts}</p>
                        </div>
                        <Database className="w-8 h-8 text-purple-500" />
                      </div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm border">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-500">System Uptime</p>
                          <p className="text-2xl font-bold text-emerald-600">{adminStats.systemUptime}</p>
                        </div>
                        <CheckCircle className="w-8 h-8 text-emerald-500" />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Content */}
              <div className="p-8">
                {isEditing ? (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-6">Edit Profile</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Username
                        </label>
                        <input
                          type="text"
                          value={editForm.username}
                          onChange={(e) => setEditForm({...editForm, username: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          required
                          minLength={3}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          value={editForm.email}
                          onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          required
                        />
                      </div>
                    </div>
                    <div className="flex space-x-4 pt-6">
                      <button
                        onClick={handleEditSubmit}
                        disabled={updateLoading}
                        className="flex items-center px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors disabled:opacity-50 font-medium"
                      >
                        <Save className="w-5 h-5 mr-2" />
                        {updateLoading ? 'Saving...' : 'Save Changes'}
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="flex items-center px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors font-medium"
                      >
                        <X className="w-5 h-5 mr-2" />
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-8">
                    {/* User Information */}
                    <div>
                      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Profile Information</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg border">
                            <User className="w-6 h-6 text-gray-500" />
                            <div>
                              <p className="text-sm text-gray-500 font-medium">Username</p>
                              <p className="text-lg font-semibold text-gray-800">{user.username}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg border">
                            <Mail className="w-6 h-6 text-gray-500" />
                            <div>
                              <p className="text-sm text-gray-500 font-medium">Email</p>
                              <p className="text-lg font-semibold text-gray-800">{user.email}</p>
                            </div>
                          </div>
                        </div>
                        <div className="space-y-4">
                          <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg border">
                            <Shield className="w-6 h-6 text-gray-500" />
                            <div>
                              <p className="text-sm text-gray-500 font-medium">Role</p>
                              <p className="text-lg font-semibold text-gray-800 capitalize">{user.role}</p>
                            </div>
                          </div>
                          {user.createdAt && (
                            <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg border">
                              <Clock className="w-6 h-6 text-gray-500" />
                              <div>
                                <p className="text-sm text-gray-500 font-medium">Member Since</p>
                                <p className="text-lg font-semibold text-gray-800">{formatDate(user.createdAt)}</p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end pt-6 border-t">
                      <button
                        onClick={() => setIsEditing(true)}
                        className="flex items-center px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors font-medium"
                      >
                        <Edit className="w-5 h-5 mr-2" />
                        Edit Profile
                      </button>
                    </div>

                    {/* Last Updated */}
                    {user.updatedAt && (
                      <div className="text-sm text-gray-500 text-center pt-6 border-t">
                        Last updated: {formatDate(user.updatedAt)}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;