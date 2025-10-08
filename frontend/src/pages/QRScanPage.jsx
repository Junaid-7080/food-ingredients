import React from 'react';
import QRScanner from '../components/Auth/QRScanner';

const QRScanPage = () => {
  return (
    <div className="page qr-scan-page">
      <h1>Scan QR Code</h1>
      <QRScanner />
    </div>
  );
};

export default QRScanPage;