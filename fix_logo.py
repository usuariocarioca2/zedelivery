from PIL import Image
import os

img_path = 'c:\\Users\\vidad\\OneDrive\\Documentos\\ZeDeliveryWeb\\logo.png'
if os.path.exists(img_path):
    img = Image.open(img_path).convert('RGBA')
    data = img.getdata()

    new_data = []
    for item in data:
        # Check if pixel is dark (part of the logo)
        if item[0] < 80 and item[1] < 80 and item[2] < 80:
            # Preserve dark pixels but make them fully black to be safe
            new_data.append((0, 0, 0, item[3]))
        else:
            # Everything else (checkerboard or white background) becomes transparent
            new_data.append((255, 255, 255, 0))

    img.putdata(new_data)
    img.save(img_path, 'PNG')
    print("Logo background removed successfully.")
else:
    print("Logo file not found.")
