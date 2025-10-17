import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ArrowLeft, Mail, Calendar, Pencil, Upload, X } from 'lucide-react';
import { API_BASE_URL, mockFileUpload } from '../api/config';

const EditUserPage = ({ userId, onBack }) => {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
  });
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/users/${userId}`);
        const userData = response.data;
        setUser(userData);
        setFormData({
          firstName: userData.firstName || '',
          lastName: userData.lastName || '',
          email: userData.email || '',
          phone: userData.phone || '',
        });
      } catch (err) {
        console.error("Error fetching user:", err);
      }
    };
    if (userId) fetchUser();
  }, [userId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhotoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    setPhotoFile(null);
    setPhotoPreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      let photoUrl = user.photoUrl;
      
      if (photoFile) {
        photoUrl = await mockFileUpload(photoFile);
      }
      
      const updateData = {
        ...formData,
        photoUrl
      };
      
      await axios.put(`${API_BASE_URL}/users/${userId}`, updateData);
      alert('Profile updated successfully!');
      onBack();
    } catch (err) {
      console.error("Error updating user:", err);
      alert('Failed to update profile: ' + (err.response?.data?.error || err.message));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-100 to-blue-50 p-8 flex items-center justify-center">
        <p className="text-gray-800 text-xl">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-100 to-blue-50 p-8">
      <div className="max-w-5xl mx-auto">
        <button 
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors font-semibold bg-white px-6 py-3 rounded-xl backdrop-blur-sm border border-blue-200 hover:border-sky-400 transform hover:scale-105 shadow-md"
        >
          <ArrowLeft size={18} /> Back to Dashboard
        </button>

        <h1 className="text-4xl font-bold text-gray-800 mb-8 flex items-center gap-3">
          <Pencil size={32} className="text-blue-600" /> Edit Profile: {user?.firstName} {user?.lastName}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-white backdrop-blur-md rounded-3xl shadow-xl p-8 border border-blue-200 text-center hover:border-sky-400 transition-colors">
              <div className="relative mb-6 inline-block group">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-sky-400 shadow-lg transform group-hover:scale-110 transition-transform">
                  <img 
                    src={user?.photoUrl}
                    alt={user?.firstName}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">{user?.firstName} {user?.lastName}</h2>
              <p className="text-gray-600 flex items-center justify-center gap-2 mb-3">
                <Mail size={16} /> {user?.email}
              </p>
              <p className="text-gray-600 flex items-center justify-center gap-2 mb-6">
                <Calendar size={16} /> Age: {user?.age}
              </p>
              <div className="border-t border-blue-200 pt-6">
                <p className="text-xs font-medium text-gray-500 mb-3">FOLLOWER STATUS</p>
                <div className="flex justify-between">
                  <div className="bg-sky-50 rounded-lg px-3 py-2 flex-1 mr-2 border border-blue-100">
                    <p className="text-lg font-bold text-sky-600">{user?.followers}</p>
                    <p className="text-xs text-gray-600">followers</p>
                  </div>
                  <div className="bg-blue-50 rounded-lg px-3 py-2 flex-1 border border-blue-100">
                    <p className="text-lg font-bold text-blue-600">{user?.following}</p>
                    <p className="text-xs text-gray-600">following</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Edit Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white backdrop-blur-md rounded-3xl shadow-xl p-8 border border-blue-200 hover:border-sky-400 transition-colors space-y-6">
              <h3 className="font-bold text-xl text-gray-800 border-b border-blue-200 pb-4 flex items-center gap-2">
                <Pencil size={20} className="text-blue-600" /> Update Details
              </h3>

              {/* Photo Upload */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Change Profile Photo</label>
                <div className="flex items-center gap-4">
                  {photoPreview ? (
                    <div className="relative">
                      <img 
                        src={photoPreview} 
                        alt="New Preview" 
                        className="w-24 h-24 rounded-full object-cover border-2 border-sky-400"
                      />
                      <button
                        type="button"
                        onClick={removePhoto}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ) : (
                    <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-blue-200">
                      <img 
                        src={user?.photoUrl}
                        alt="Current"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <label className="cursor-pointer bg-white backdrop-blur-sm border-2 border-blue-200 rounded-xl px-6 py-3 text-blue-600 hover:bg-blue-50 hover:border-sky-400 transition-all flex items-center gap-2 shadow-sm font-semibold">
                    <Upload size={20} />
                    {photoPreview ? 'Change Photo' : 'Update Photo'}
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">First Name</label>
                  <input 
                    type="text" 
                    name="firstName" 
                    value={formData.firstName} 
                    onChange={handleChange} 
                    required 
                    className="w-full bg-white backdrop-blur-sm border-2 border-blue-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:border-sky-500 focus:bg-blue-50 transition-all shadow-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Last Name</label>
                  <input 
                    type="text" 
                    name="lastName" 
                    value={formData.lastName} 
                    onChange={handleChange} 
                    required 
                    className="w-full bg-white backdrop-blur-sm border-2 border-blue-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:border-sky-500 focus:bg-blue-50 transition-all shadow-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Email</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  required 
                  className="w-full bg-white backdrop-blur-sm border-2 border-blue-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:border-sky-500 focus:bg-blue-50 transition-all shadow-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Phone (Optional)</label>
                <input 
                  type="tel" 
                  name="phone" 
                  value={formData.phone} 
                  onChange={handleChange} 
                  className="w-full bg-white backdrop-blur-sm border-2 border-blue-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:border-sky-500 focus:bg-blue-50 transition-all shadow-sm"
                />
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-sky-400 to-blue-600 text-white font-bold rounded-xl hover:from-sky-500 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-2xl transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? '⏳ Saving...' : '💾 Save Changes'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditUserPage;
