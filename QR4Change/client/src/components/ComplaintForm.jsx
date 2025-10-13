import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import { AnimatePresence,motion } from 'framer-motion';
import { CheckCircleIcon } from '@heroicons/react/24/solid';
import 'react-toastify/dist/ReactToastify.css';

export default function ComplaintForm() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const city = searchParams.get('city') || '';
  const area = searchParams.get('area') || '';

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: '',
    image: null,
  });
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [complaintId, setComplaintId] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'file' ? files[0] : value,
    }));
  };

  const getUserIdFromToken = async () => {
    try {
      const res = await fetch('http://localhost:8000/api/user/loggeduser', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const data = await res.json();
      return data.user?._id;
    } catch (error) {
      console.error('Error fetching user:', error);
      return null;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const userId = await getUserIdFromToken();
    if (!userId) {
      toast.error('User not authenticated');
      return;
    }

    const formPayload = new FormData();
    formPayload.append('title', formData.title);
    formPayload.append('description', formData.description);
    formPayload.append('image', formData.image);
    formPayload.append('location', area);
    formPayload.append('city', city);
    formPayload.append('category', formData.type);
    formPayload.append('userId', userId);

    try {
      const res = await fetch('http://localhost:8000/api/complaint/register-complaint', {
        method: 'POST',
        body: formPayload,
      });

      const result = await res.json();
      if (result.status === 'success') {
        setComplaintId(result.complaint._id);
        setShowSuccessModal(true);
        toast.success('Complaint Registered Successfully!');
    
      } else {
        toast.error('Error: ' + result.message);
      }
    } catch (error) {
      console.error('Server error:', error);
      toast.error('Something went wrong!');
    }
  };

  const handleTrackComplaint = () => {
    setShowSuccessModal(false);
    navigate(`/track-complaint/${complaintId}`);
  };

  const handleGoHome = () => {
    setShowSuccessModal(false);
    navigate('/dashboard'); // Changed from '/' to '/dashboard'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-green-300 flex items-center justify-center p-4">
      <ToastContainer />
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-xl space-y-4"
        encType="multipart/form-data"
      >
        <h2 className="text-2xl font-bold text-green-700">File a Complaint</h2>

        <div>
          <label className="block text-sm font-medium text-gray-700">Complaint Title</label>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="e.g. Broken Streetlight"
            className="w-full mt-1 p-2 border border-gray-300 rounded-md"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Complaint Type</label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            required
            className="w-full mt-1 p-2 border border-gray-300 rounded-md"
          >
            <option value="">-- Select --</option>
            <option value="Garbage">Garbage</option>
            <option value="Water Leakage">Water Leakage</option>
            <option value="Street Light">Street Light</option>
            <option value="Road Damage">Road Damage</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            required
            className="w-full mt-1 p-2 border border-gray-300 rounded-md"
            placeholder="Write details about the complaint..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Upload Image</label>
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            required
            className="mt-1"
          />
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700">City</label>
            <input
              type="text"
              value={city}
              readOnly
              className="w-full mt-1 p-2 border border-gray-300 rounded-md bg-gray-100 cursor-not-allowed"
            />
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700">Area</label>
            <input
              type="text"
              value={area}
              readOnly
              className="w-full mt-1 p-2 border border-gray-300 rounded-md bg-gray-100 cursor-not-allowed"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 text-white p-2 rounded-md hover:bg-green-700 transition"
        >
          Submit Complaint
        </button>
      </form>

      <AnimatePresence>
        {showSuccessModal && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <motion.div
              className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl relative overflow-hidden"
              initial={{ scale: 0.7, y: 100 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.7, y: 100 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 to-green-600"></div>
              <div className="flex items-center justify-center mb-4">
                <CheckCircleIcon className="h-16 w-16 text-green-500 animate-pulse" />
              </div>
              <h2 className="text-3xl font-bold text-green-700 text-center mb-4">Complaint Registered!</h2>
              <p className="text-gray-600 text-center mb-6">Your complaint has been successfully submitted. Redirecting to dashboard...</p>
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Complaint Details</h3>
                <div className="space-y-2 text-sm text-gray-700">
                  <p><span className="font-medium">Complaint ID:</span> {complaintId}</p>
                  <p><span className="font-medium">Title:</span> {formData.title}</p>
                  <p><span className="font-medium">Category:</span> {formData.type}</p>
                  <p><span className="font-medium">Location:</span> {area}, {city}</p>
                  <p><span className="font-medium">Description:</span> {formData.description}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={handleTrackComplaint}
                  className="flex-1 bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 transition-all duration-300 transform hover:scale-105"
                >
                  Track Complaint
                </button>
                <button
                  onClick={handleGoHome}
                  className="flex-1 bg-gray-600 text-white p-3 rounded-lg hover:bg-gray-700 transition-all duration-300 transform hover:scale-105"
                >
                  Go to Dashboard
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}