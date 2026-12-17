import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "savedDirectory")

model = tf.saved_model.load(MODEL_PATH)
