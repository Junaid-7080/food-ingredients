import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQRScanner } from '../../hooks/useQRScanner';
import Button from '../Common/Button';
import { validateQRCode } from '../../utils/qrUtils';
import '../../styles/auth.css';

const QRScanner = () => {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const fileInputRef = useRef(null);
  const { startScanning, stopScanning, scanResult, scanImage, error: scanError } = useQRScanner();

  useEffect(() => {
    return () => {
      stopScanning();
    };
  }, [stopScanning]);

  useEffect(() => {
    if (scanError) {
      setError(scanError);
    }
  }, [scanError]);

  useEffect(() => {
    if (scanResult) {
      setIsScanning(false);
      stopScanning();

      try {
        const qrData = scanResult.toString();
        // Validate if this is our website's QR code
        if (validateQRCode(qrData)) {
          const recipeId = qrData.split(':')[1];
          // Redirect to register page with recipe ID
          navigate(`/register?recipe=${recipeId}`);
        } else {
          setError('This QR code is not from our website. Please scan a valid QR code.');
        }
      } catch (err) {
        console.error('Error processing QR code:', err);
        setError('Invalid QR code data');
      }
    }
  }, [scanResult, stopScanning, navigate]);

  const handleStartScan = async () => {
    try {
      setSelectedImage(null);
      setError('');
      setIsScanning(true);
      await startScanning();
    } catch (err) {
      console.error('Start scanning error:', err);
      setError('Failed to start camera. Please make sure camera permissions are granted.');
      setIsScanning(false);
    }
  };

  const handleStopScan = async () => {
    try {
      await stopScanning();
      setIsScanning(false);
    } catch (err) {
      console.error('Stop scanning error:', err);
      setError('Failed to stop camera');
    }
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (file) {
      try {
        // Show image preview
        const reader = new FileReader();
        reader.onload = (e) => {
          setSelectedImage(e.target.result);
        };
        reader.readAsDataURL(file);

        // Stop any ongoing scanning
        await stopScanning();
        setIsScanning(false);
        
        // Scan the uploaded file
        await scanImage(file);
      } catch (err) {
        console.error('Image upload error:', err);
        setError('Failed to scan image');
      }
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="qr-scanner-container">
      <h2>QR Code Scanner</h2>
      
      <div className="scan-options">
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          ref={fileInputRef}
          style={{ display: 'none' }}
        />
        
        <div className="button-group">
          {!isScanning ? (
            <>
              <Button onClick={handleStartScan} className="scan-button">
                Start Camera Scan
              </Button>
              <Button onClick={handleUploadClick} className="upload-button">
                Upload QR Image
              </Button>
            </>
          ) : (
            <Button onClick={handleStopScan} className="stop-button">
              Stop Scanning
            </Button>
          )}
        </div>
      </div>

      {selectedImage && (
        <div className="image-preview">
          <img src={selectedImage} alt="Selected QR Code" />
        </div>
      )}

      <div id="reader" className="scanner-preview"></div>

      {scanResult && (
        <div className="scan-result">
          <h3>Scanned Result:</h3>
          <p>{scanResult}</p>
        </div>
      )}

      {error && <p className="error-message">{error}</p>}
    </div>
  );
};

export default QRScanner;