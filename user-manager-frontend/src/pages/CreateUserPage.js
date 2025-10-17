import { ArrowLeft, Plus, Mail, Phone, Upload, X } from 'lucide-react';
import { useState } from 'react';
import axios from 'axios';
import { API_BASE_URL, mockFileUpload } from '../api/config';

const CreateUserPage = ({ onBack }) => {
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', phone: '', dateOfBirth: '' });
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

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
      let photoUrl = null;
      
      if (photoFile) {
        photoUrl = await mockFileUpload(photoFile);
      }
      
      const userData = {
        ...formData,
        photoUrl: photoUrl || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + formData.firstName
      };
      
      await axios.post(`${API_BASE_URL}/users`, userData);
      alert('User created successfully!');
      onBack();
    } catch (err) {
      console.error("Error creating user:", err);
      alert('Failed to create user: ' + (err.response?.data?.error || err.message));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-100 to-blue-50 p-8">
      <div className="max-w-2xl mx-auto">
        <button 
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors font-semibold bg-white px-6 py-3 rounded-xl backdrop-blur-sm border border-blue-200 hover:border-sky-400 transform hover:scale-105 shadow-md"
        >
          <ArrowLeft size={18} /> Back to Dashboard
        </button>
        
        <div className="bg-white backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden border border-blue-200 hover:border-sky-400 transition-colors">
          <div className="bg-gradient-to-r from-sky-400 to-blue-600 p-8">
            <h1 className="text-4xl font-bold text-white flex items-center gap-3">
              <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-sm">
                <Plus size={32} />
              </div>
              Create New User
            </h1>
          </div>
          
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            

            {/* Name Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">First Name</label>
                <input 
                  type="text" 
                  name="firstName" 
                  placeholder="Enter first name" 
                  value={formData.firstName} 
                  onChange={handleChange} 
                  required 
                  className="w-full bg-white backdrop-blur-sm border-2 border-blue-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-sky-500 focus:bg-blue-50 transition-all shadow-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Last Name</label>
                <input 
                  type="text" 
                  name="lastName" 
                  placeholder="Enter last name" 
                  value={formData.lastName} 
                  onChange={handleChange} 
                  required 
                  className="w-full bg-white backdrop-blur-sm border-2 border-blue-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-sky-500 focus:bg-blue-50 transition-all shadow-sm"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">Email Address</label>
              <div className="flex items-center gap-3 bg-white backdrop-blur-sm border-2 border-blue-200 rounded-xl px-4 py-3 focus-within:border-sky-500 focus-within:bg-blue-50 transition-all shadow-sm">
                <Mail size={20} className="text-gray-500 flex-shrink-0" />
                <input 
                  type="email" 
                  name="email" 
                  placeholder="user@example.com" 
                  value={formData.email} 
                  onChange={handleChange} 
                  required 
                  className="flex-1 bg-transparent outline-none text-gray-800 placeholder-gray-400"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">Phone Number (Optional)</label>
              <div className="flex items-center gap-3 bg-white backdrop-blur-sm border-2 border-blue-200 rounded-xl px-4 py-3 focus-within:border-sky-500 focus-within:bg-blue-50 transition-all shadow-sm">
                <Phone size={20} className="text-gray-500 flex-shrink-0" />
                <input 
                  type="tel" 
                  name="phone" 
                  placeholder="+1 (555) 000-0000" 
                  value={formData.phone} 
                  onChange={handleChange} 
                  className="flex-1 bg-transparent outline-none text-gray-800 placeholder-gray-400"
                />
              </div>
            </div>

            {/* DOB */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">Date of Birth</label>
              <input 
                type="date" 
                name="dateOfBirth" 
                value={formData.dateOfBirth} 
                onChange={handleChange} 
                required 
                className="w-full bg-white backdrop-blur-sm border-2 border-blue-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:border-sky-500 focus:bg-blue-50 transition-all shadow-sm"
              />
            </div>

            {/* Photo Upload */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">Profile Photo</label>
              <div className="flex items-center gap-4">
                {photoPreview && (
                  <div className="relative">
                    <img 
                      src={photoPreview} 
                      alt="Preview" 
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
                )}
                <label className="cursor-pointer bg-white backdrop-blur-sm border-2 border-blue-200 rounded-xl px-6 py-3 text-blue-600 hover:bg-blue-50 hover:border-sky-400 transition-all flex items-center gap-2 shadow-sm font-semibold">
                  <Upload size={20} />
                  {photoPreview ? 'Change Photo' : 'Upload Photo'}
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
                <br></br>
              </div>
            </div>
            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-gradient-to-r from-sky-400 to-blue-600 text-white font-bold rounded-xl hover:from-sky-500 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-2xl transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? '⏳ Creating...' : '✨ Create User Profile'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateUserPage;
