import { useState, useCallback } from 'react';
import { Html5Qrcode } from 'html5-qrcode';

export const useQRScanner = () => {
  const [scanResult, setScanResult] = useState(null);
  const [error, setError] = useState(null);
  const [scanner, setScanner] = useState(null);

  const startScanning = useCallback(async () => {
    try {
      const html5QrCode = new Html5Qrcode("reader");
      setScanner(html5QrCode);

      const config = {
        fps: 10,
        qrbox: { width: 250, height: 250 },
        aspectRatio: 1.0,
      };

      await html5QrCode.start(
        { facingMode: "environment" },
        config,
        (decodedText) => {
          console.log('QR Code detected:', decodedText);
          setScanResult(decodedText);
          html5QrCode.stop();
        },
        (errorMessage) => {
          // Ignore errors during scanning
          console.log(errorMessage);
        }
      );
    } catch (err) {
      console.error('Scanner initialization error:', err);
      setError(err.message || 'Failed to start scanner');
    }
  }, []);

  const stopScanning = useCallback(async () => {
    if (scanner) {
      try {
        await scanner.stop();
        setScanResult(null);
        setError(null);
        setScanner(null);
      } catch (err) {
        console.error('Error stopping scanner:', err);
        setError('Failed to stop scanner');
      }
    }
  }, [scanner]);

  const scanImage = useCallback(async (imageData) => {
    try {
      const html5QrCode = new Html5Qrcode("reader");
      setScanner(html5QrCode);

      const result = await html5QrCode.scanFile(imageData, true);
      console.log('QR Code from image:', result);
      setScanResult(result);

      // Clean up after successful scan
      await html5QrCode.clear();
      setScanner(null);
    } catch (err) {
      console.error('Image scanning error:', err);
      setError(err.message || 'Failed to scan QR code from image');
    }
  }, []);

  return {
    scanResult,
    error,
    startScanning,
    stopScanning,
    scanImage
  };
};