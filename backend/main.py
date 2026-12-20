
from flask import Flask, request, jsonify, send_file
from io import BytesIO
from PIL import Image
import numpy as np
import tensorflow as tf
import os
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Load the TensorFlow SavedModel
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "savedDirectory")

stylize_model = tf.saved_model.load(MODEL_PATH)

# Function to load and preprocess the image
def load_image(image_file, image_size=(512, 512)):
    img = Image.open(image_file).convert("RGB")
    img = np.array(img).astype
if __name__ == '__main__':
    app.run(host="127.0.0.1", port=5000, debug=False)
        
        
       
       
       