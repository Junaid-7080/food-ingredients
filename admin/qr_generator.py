import qrcode
import sys
import os

def generate_qr_code(data: str, output_file: str):
    """Generate a QR code and save it to a file."""
    qr = qrcode.QRCode(version=1, box_size=10, border=5)
    qr.add_data(data)
    qr.make(fit=True)
    
    img = qr.make_image(fill_color="black", back_color="white")
    img.save(output_file)

def main():
    if len(sys.argv) != 3:
        print("Usage: python qr_generator.py <data> <output_file>")
        sys.exit(1)
    
    data = sys.argv[1]
    output_file = sys.argv[2]
    
    generate_qr_code(data, output_file)
    print(f"QR code generated and saved to {output_file}")

if __name__ == "__main__":
    main()