import os
from rembg import remove

def main():
    directory = "."
    files = [f for f in os.listdir(directory) if f.endswith(".png") and f != "logo.png"]
    
    print(f"Found {len(files)} files to process.")
    for file in files:
        filepath = os.path.join(directory, file)
        print(f"Processing {file}...")
        try:
            with open(filepath, 'rb') as i:
                input_data = i.read()
            output_data = remove(input_data)
            with open(filepath, 'wb') as o:
                o.write(output_data)
            print(f"Success for {file}")
        except Exception as e:
            print(f"Failed to process {file}: {e}")
            
if __name__ == "__main__":
    main()
