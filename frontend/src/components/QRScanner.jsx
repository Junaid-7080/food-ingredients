import React, { useEffect, useState } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { sampleQRData } from '../assets/sampleQRData';
import styles from './QRScanner.module.css';

const QRScanner = () => {
  const [scanResult, setScanResult] = useState(null);

  useEffect(() => {
    const scanner = new Html5QrcodeScanner('reader', {
      qrbox: {
        width: 250,
        height: 250
      },
      fps: 5
    });

    const success = (result) => {
      scanner.clear();
      setScanResult(result);
      // Find matching recipe from sample data
      const matchingRecipe = sampleQRData.find(recipe => recipe.data === result);
      if (matchingRecipe) {
        console.log('Recipe found:', matchingRecipe);
      }
    };

    const error = (err) => {
      console.warn(err);
    };

    scanner.render(success, error);

    return () => {
      scanner.clear();
    };
  }, []);

  return (
    <div className={styles.container}>
      <h2>QR Code Scanner</h2>
      <div id="reader" className={styles.reader}></div>
      {scanResult && (
        <div className={styles.result}>
          <h3>Scan Result:</h3>
          <p>{scanResult}</p>
        </div>
      )}
    </div>
  );
};

export default QRScanner;