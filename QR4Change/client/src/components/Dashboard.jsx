import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { Html5Qrcode } from 'html5-qrcode';
import { FaQrcode, FaUpload, FaTimes } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState('');
  const scannerRef = useRef(null);
  const html5QrCodeRef = useRef(null);
  const navigate = useNavigate();

  // Fetch user data
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;

    axios
      .get('http://localhost:8000/api/user/loggeduser', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setUser(res.data.user);
      })
      .catch((err) => {
        console.error('Error fetching user:', err);
        toast.error('Failed to fetch user data.', {
          position: 'top-right',
          autoClose: 3000,
        });
      });
  }, []);

  // Manage scanner lifecycle
  useEffect(() => {
    if (scanning) {
      startScanner();
    }
    return () => {
      if (scanning) {
        stopScanner();
      }
    };
  }, [scanning]);

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  const startScanner = async () => {
    const config = { fps: 10, qrbox: 250 };
    const qrCodeRegionId = 'qr-reader';

    html5QrCodeRef.current = new Html5Qrcode(qrCodeRegionId);

    try {
      // Check camera permissions
      const permissionStatus = await navigator.permissions.query({ name: 'camera' });
      if (permissionStatus.state === 'denied') {
        toast.error('Camera permission denied. Please allow camera access.', {
          position: 'top-right',
          autoClose: 3000,
        });
        setScanning(false);
        return;
      }

      // Get available cameras
      const cameras = await Html5Qrcode.getCameras();
      if (!cameras || cameras.length === 0) {
        toast.error('No cameras found on this device.', {
          position: 'top-right',
          autoClose: 3000,
        });
        setScanning(false);
        return;
      }

      // Start scanner with the first available camera
      await html5QrCodeRef.current.start(
        cameras[0].id || { facingMode: 'environment' },
        config,
        (decodedText, decodedResult) => {
          setScanResult(decodedText);
          stopScanner();

          // Validate and redirect to the scanned URL
          if (isValidUrl(decodedText)) {
            toast.success('QR Code scanned successfully! Redirecting...', {
              position: 'top-right',
              autoClose: 2000,
            });
            setTimeout(() => {
              // Check if the URL is internal (relative to your app) or external
              const url = new URL(decodedText);
              if (url.origin === window.location.origin) {
                navigate(url.pathname + url.search + url.hash);
              } else {
                window.location.href = decodedText; // External URL
              }
            }, 2000); // Delay to show toast
          } else {
            toast.error('Scanned QR code is not a valid URL.', {
              position: 'top-right',
              autoClose: 3000,
            });
          }
        },
        (error) => {
          console.warn(`QR scan error:`, error);
        }
      );
    } catch (err) {
      console.error('Unable to start scanning:', err.message, err.stack);
      toast.error('Failed to start scanner. Check console for details.', {
        position: 'top-right',
        autoClose: 3000,
      });
      setScanning(false);
    }
  };

  const stopScanner = async () => {
    if (html5QrCodeRef.current) {
      try {
        await html5QrCodeRef.current.stop();
        await html5QrCodeRef.current.clear();
      } catch (err) {
        console.error('Error stopping scanner:', err);
      }
    }
    setScanning(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-green-300 flex flex-col">
      {/* Navbar */}
      <nav className="flex justify-between items-center bg-green-700 text-white px-6 py-4 shadow-lg">
        <h1 className="text-2xl font-bold tracking-wide">🌱 QR4Change Dashboard</h1>
        {user && (
          <div className="flex items-center gap-2 text-lg">
            <span>Hello,</span>
            <span className="font-semibold">{user.name}</span>
          </div>
        )}
      </nav>

      {/* Main Section */}
      <div className="flex-grow flex flex-col items-center justify-center p-4">
        {!scanning ? (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="bg-white p-10 rounded-3xl shadow-2xl flex flex-col gap-8 items-center w-full max-w-md"
          >
            <h2 className="text-3xl font-semibold text-green-700">Scan or Upload</h2>

            {/* Scan QR Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              onClick={() => setScanning(true)}
              className="flex items-center gap-4 bg-green-600 hover:bg-green-700 text-white px-6 py-3 text-xl rounded-xl shadow-md transition"
            >
              <FaQrcode size={28} />
              Scan QR Code
            </motion.button>

            {/* Upload Image */}
            <label className="flex items-center gap-4 bg-green-500 hover:bg-green-600 text-white px-6 py-3 text-xl rounded-xl shadow-md transition cursor-pointer">
              <FaUpload size={24} />
              Upload Image
              <input type="file" accept="image/*" className="hidden" />
            </label>

            {/* Show last scanned result */}
            {scanResult && (
              <div className="text-center text-green-700 font-medium">
                Last Scanned: <br />
                <span className="text-sm text-gray-800">{scanResult}</span>
              </div>
            )}
          </motion.div>
        ) : (
          <div className="bg-white p-4 rounded-xl shadow-lg w-full max-w-md flex flex-col items-center">
            <h3 className="text-xl font-semibold text-green-700 mb-2">Scanning...</h3>
            <div
              id="qr-reader"
              ref={scannerRef}
              className="w-full border-4 border-green-600 rounded-xl overflow-hidden"
              style={{ height: '300px' }}
            ></div>
            <button
              onClick={stopScanner}
              className="mt-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 flex items-center gap-2"
            >
              <FaTimes /> Stop Scanning
            </button>
          </div>
        )}
      </div>
    </div>
  );
}