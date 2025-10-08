const defaultQRCodeData = {
  id: "DEMO_QR",
  text: "Recipe Demo QR Code",
  data: "recipe:demo123"
};

export const validateQRCode = (scannedData) => {
  // Check if the scanned data matches our expected format
  if (scannedData === defaultQRCodeData.data) {
    return true;
  }
  return false;
};

export default defaultQRCodeData;