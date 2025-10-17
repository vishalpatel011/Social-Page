import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../api/config';
import { Plus, Pencil, Users, Trash2, Heart } from 'lucide-react';

const DashboardPage = ({ currentFollowerId, setCurrentFollowerId, onCreateUser, onEditUser }) => {
  const [users, setUsers] = useState([]);
  const [isFollowing, setIsFollowing] = useState(new Set());
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all users from backend
  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_BASE_URL}/users`);
      setUsers(response.data);
      
      if (response.data.length > 0 && currentFollowerId === null) {
        setCurrentFollowerId(response.data[0].id);
      }
    } catch (err) {
      console.error("Error fetching users:", err);
      setError("Failed to load users from backend");
    } finally {
      setIsLoading(false);
    }
  }, [currentFollowerId, setCurrentFollowerId]);

  // Fetch following status for current user
  const fetchFollowingStatus = useCallback(async () => {
    if (!currentFollowerId) return;
    try {
      const response = await axios.get(`${API_BASE_URL}/users/${currentFollowerId}/following-ids`);
      setIsFollowing(new Set(response.data));
    } catch (err) {
      console.error("Error fetching following status:", err);
    }
  }, [currentFollowerId]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);
  
  useEffect(() => {
    fetchFollowingStatus();
  }, [currentFollowerId, fetchFollowingStatus]);

  // Handle follow/unfollow
  const handleFollowToggle = async (followedId) => {
    if (!currentFollowerId) return alert("Please select a user first");
    
    const isCurrentlyFollowing = isFollowing.has(followedId);
    
    try {
      if (isCurrentlyFollowing) {
        // UNFOLLOW
        await axios.delete(`${API_BASE_URL}/users/${followedId}/follow`, {
          data: { followerId: currentFollowerId }
        });
      } else {
        // FOLLOW
        await axios.post(`${API_BASE_URL}/users/${followedId}/follow`, {
          followerId: currentFollowerId
        });
      }
      
      // Refresh data from backend
      fetchUsers();
      fetchFollowingStatus();
    } catch (err) {
      alert(`Failed: ${err.response?.data?.error || 'Could not connect to backend'}`);
    }
  };

  const handleDeleteUser = async (userId) => {
    const user = users.find(u => u.id === userId);
    if (!user) return;
    
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${user.firstName} ${user.lastName}? This action cannot be undone.`
    );
    
    if (!confirmDelete) return;
    
    try {
      await axios.delete(`${API_BASE_URL}/users/${userId}`);
      alert('User deleted successfully!');
      fetchUsers();
      
      // If we deleted the current user, switch to another user
      if (userId === currentFollowerId) {
        const remainingUsers = users.filter(u => u.id !== userId);
        if (remainingUsers.length > 0) {
          setCurrentFollowerId(remainingUsers[0].id);
        }
      }
    } catch (err) {
      alert(`Failed to delete user: ${err.response?.data?.error || 'Could not connect to backend'}`);
    }
  };

  const currentUser = users.find(u => u.id === currentFollowerId) || users[0];
  const otherUsers = users.filter(u => u.id !== currentFollowerId);

  if (!currentUser) {
    return <div className="text-white">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-100 to-blue-50">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-blue-200 shadow-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-sky-400 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
              <Users size={24} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">
              IndiaBuys
            </h1>
          </div>
          <button
            onClick={onCreateUser}
            className="flex items-center gap-2 bg-gradient-to-r from-sky-400 to-blue-600 hover:from-sky-500 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105"
          >
            <Plus size={20} /> Create User
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Current User Profile Section */}
        <div className="mb-16">
          <div className="bg-white backdrop-blur-md rounded-3xl border border-blue-200 overflow-hidden shadow-2xl hover:shadow-blue-500/30 transition-all duration-300">
            <div className="relative">
              {/* Background gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-sky-50 via-transparent to-blue-50"></div>
              
              <div className="relative p-8 md:p-12 flex flex-col lg:flex-row items-center gap-12">
                {/* Profile Image */}
                <div className="flex-shrink-0">
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-sky-400 to-blue-600 rounded-3xl blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-300 animate-pulse"></div>
                    <img
                      src={currentUser.photoUrl}
                      alt={currentUser.firstName}
                      className="relative w-64 h-64 rounded-3xl object-cover border-4 border-blue-200 shadow-2xl transform group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </div>

                {/* Profile Info */}
                <div className="flex-1 text-center lg:text-left">
                  <h2 className="text-5xl font-bold text-gray-800 mb-3 drop-shadow-sm">
                    {currentUser.firstName} {currentUser.lastName}
                  </h2>
                  <p className="text-xl text-blue-600 mb-8">{currentUser.age} years old</p>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-8 max-w-md">
                    <div className="bg-gradient-to-br from-sky-50 to-blue-50 backdrop-blur-sm rounded-2xl p-6 border border-blue-200 hover:bg-blue-100 transition-all duration-300 transform hover:scale-105 shadow-md">
                      <p className="text-4xl font-bold text-sky-600">
                        {currentUser.followers >= 1000 ? `${(currentUser.followers / 1000).toFixed(1)}K` : currentUser.followers}
                      </p>
                      <p className="text-sm text-gray-600 mt-2">Followers</p>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-sky-50 backdrop-blur-sm rounded-2xl p-6 border border-blue-200 hover:bg-blue-100 transition-all duration-300 transform hover:scale-105 shadow-md">
                      <p className="text-4xl font-bold text-blue-600">{currentUser.following}</p>
                      <p className="text-sm text-gray-600 mt-2">Following</p>
                    </div>
                  </div>

                  {/* User Selector */}
                  <select
                    value={currentFollowerId}
                    onChange={(e) => setCurrentFollowerId(parseInt(e.target.value))}
                    className="w-full bg-white text-gray-800 border-2 border-blue-300 rounded-2xl px-6 py-3 font-semibold hover:bg-blue-50 focus:outline-none focus:border-sky-500 transition-all duration-300 cursor-pointer shadow-md mb-4"
                  >
                    {users.map(user => (
                      <option key={user.id} value={user.id} className="bg-white text-gray-800">
                        {user.firstName} {user.lastName}
                      </option>
                    ))}
                  </select>

                  {/* Edit Current Profile Button */}
                  <button
                    onClick={() => onEditUser(currentUser.id)}
                    className="w-full py-3 px-6 rounded-2xl font-semibold bg-gradient-to-r from-sky-400 to-blue-600 text-white hover:from-sky-500 hover:to-blue-700 transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg hover:shadow-blue-500/50"
                  >
                    <Pencil size={20} />
                    Edit My Profile
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Other Users Section */}
        <div>
          <h3 className="text-3xl font-bold text-gray-800 mb-10 flex items-center gap-3">
            <div className="w-1 h-8 bg-gradient-to-b from-sky-400 to-blue-600 rounded-full"></div>
            Discover People
          </h3>

          {otherUsers.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No other users to discover</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {otherUsers.map(user => {
                const isCurrentlyFollowing = isFollowing.has(user.id);

                return (
                  <div
                    key={user.id}
                    className="group h-full"
                  >
                    <div className="bg-white backdrop-blur-xl rounded-3xl overflow-hidden border border-blue-200 hover:border-sky-400 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/30 h-full flex flex-col shadow-lg"
                    >
                      {/* Image Container */}
                      <div className="relative overflow-hidden aspect-square bg-gradient-to-br from-sky-50 to-blue-50">
                        <img
                          src={user.photoUrl}
                          alt={user.firstName}
                          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>

                      {/* Content */}
                      <div className="p-6 flex-1 flex flex-col justify-between bg-gradient-to-b from-white to-blue-50/30">
                        <div>
                          <h4 className="text-xl font-bold text-gray-800 mb-1 group-hover:text-sky-600 transition-colors">
                            {user.firstName} {user.lastName}
                          </h4>
                          <p className="text-sm text-gray-600 mb-4">{user.age} years old</p>

                          {/* Stats */}
                          <div className="flex gap-3 mb-6 text-xs">
                            {user.followers > 0 && (
                              <div className="bg-sky-50 backdrop-blur-sm rounded-xl px-4 py-2.5 border border-blue-200 hover:bg-sky-100 transition-all hover:border-sky-400">
                                <p className="font-bold text-sky-600 text-sm">
                                  {user.followers >= 1000 ? `${(user.followers / 1000).toFixed(1)}K` : user.followers}
                                </p>
                                <p className="text-gray-600">followers</p>
                              </div>
                            )}
                            {user.following > 0 && (
                              <div className="bg-blue-50 backdrop-blur-sm rounded-xl px-4 py-2.5 border border-blue-200 hover:bg-blue-100 transition-all hover:border-blue-400">
                                <p className="font-bold text-blue-600 text-sm">{user.following}</p>
                                <p className="text-gray-600">following</p>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col gap-3">
                          {/* Follow Button - Full Width */}
                          <button
                            onClick={() => handleFollowToggle(user.id)}
                            className={`w-full py-3 px-4 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg ${
                              isCurrentlyFollowing
                                ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white hover:shadow-blue-500/50'
                                : 'bg-white backdrop-blur-sm text-blue-600 border-2 border-blue-300 hover:bg-blue-50 hover:border-sky-500'
                            }`}
                          >
                            <Heart size={18} fill={isCurrentlyFollowing ? 'currentColor' : 'none'} />
                            {isCurrentlyFollowing ? 'Following' : 'Follow'}
                          </button>

                          {/* Edit and Delete Buttons - Side by Side */}
                          <div className="flex gap-3">
                            <button
                              onClick={() => onEditUser(user.id)}
                              className="flex-1 py-2.5 px-4 rounded-xl font-semibold bg-white backdrop-blur-sm text-blue-600 border border-blue-200 hover:bg-blue-50 hover:border-blue-400 hover:text-blue-700 transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2"
                              title="Edit Profile"
                            >
                              <Pencil size={16} />
                              <span className="text-sm">Edit</span>
                            </button>
                            <button
                              onClick={() => handleDeleteUser(user.id)}
                              className="flex-1 py-2.5 px-4 rounded-xl font-semibold bg-white backdrop-blur-sm text-red-600 border border-red-200 hover:bg-red-50 hover:border-red-400 hover:text-red-700 transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2"
                              title="Delete Profile"
                            >
                              <Trash2 size={16} />
                              <span className="text-sm">Delete</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;