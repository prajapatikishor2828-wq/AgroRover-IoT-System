from flask import Flask, request, jsonify
from tensorflow.keras.models import load_model  # type: ignore
from PIL import Image, ImageFilter, ImageStat
import numpy as np
from flask_cors import CORS
import io

app = Flask(__name__)
CORS(app)

# Load your trained model
try:
    model = load_model('leaf_model.h5')
    print("Model loaded successfully")
except Exception as e:
    print(f"Error loading model: {e}")
    model = None

def analyze_image_characteristics(image):
    """
    Comprehensive image analysis to detect if it's likely a leaf
    """
    try:
        # Convert to numpy array
        img_array = np.array(image)
        
        # Check if image is color (3 channels)
        if len(img_array.shape) != 3 or img_array.shape[2] != 3:
            return False, "Image must be a color image (RGB)"
        
        # Get image statistics
        stat = ImageStat.Stat(image)
        
        # Calculate color ratios
        r, g, b = stat.mean
        total_color = r + g + b
        
        if total_color == 0:
            return False, "Invalid image color data"
        
        red_ratio = r / total_color
        green_ratio = g / total_color  
        blue_ratio = b / total_color
        
        # Calculate color dominance
        green_dominant = (green_ratio > red_ratio) and (green_ratio > blue_ratio)
        
        # Calculate color variance (leaves have texture)
        r_std, g_std, b_std = stat.stddev
        avg_std = (r_std + g_std + b_std) / 3
        
        # Check for extremely uniform colors (likely artificial images)
        if avg_std < 20:  # Very low texture
            return False, "Image lacks natural texture"
        
        # Check brightness (leaves are usually moderately lit)
        brightness = (r + g + b) / 3
        if brightness < 50 or brightness > 220:  # Too dark or too bright
            return False, "Image lighting doesn't match typical leaf conditions"
        
        # Enhanced green detection for leaves
        green_sufficient = green_ratio > 0.3  # At least 30% green
        red_blue_balanced = (red_ratio + blue_ratio) < 0.7  # Not too much red+blue
        
        # Check aspect ratio
        width, height = image.size
        aspect_ratio = max(width, height) / min(width, height)
        
        # Leaf-specific checks
        is_likely_leaf = (
            green_dominant and 
            green_sufficient and 
            red_blue_balanced and
            aspect_ratio <= 5 and  # Reasonable proportions
            avg_std >= 25  # Some texture
        )
        
        # Additional check: look for natural color distribution
        color_balance_ok = (red_ratio < 0.5 and blue_ratio < 0.4)
        
        if not is_likely_leaf or not color_balance_ok:
            reasons = []
            if not green_dominant: reasons.append("green not dominant")
            if not green_sufficient: reasons.append("insufficient green")
            if not red_blue_balanced: reasons.append("unbalanced colors") 
            if aspect_ratio > 5: reasons.append("unusual proportions")
            if avg_std < 25: reasons.append("lacks natural texture")
            if not color_balance_ok: reasons.append("unnatural color distribution")
            
            return False, f"Image doesn't appear to be a leaf: {', '.join(reasons)}"
        
        return True, "Valid leaf image"
        
    except Exception as e:
        return False, f"Error analyzing image: {str(e)}"

def detect_faces_or_text(image):
    """
    Basic detection for common non-leaf images like faces, text, signatures
    """
    try:
        img_array = np.array(image)
        width, height = image.size
        
        # Convert to grayscale for analysis
        gray_img = image.convert('L')
        gray_array = np.array(gray_img)
        
        # Check for high contrast edges (common in text/signatures)
        edge_threshold = 0.15
        edges = np.abs(np.gradient(gray_array.astype(float)))
        strong_edges = np.mean(edges) > edge_threshold * 255
        
        # Check for human skin tones (common range in RGB)
        # Skin tones typically have R > G > B and specific ratios
        if len(img_array.shape) == 3:
            r, g, b = img_array[:,:,0], img_array[:,:,1], img_array[:,:,2]
            
            # Skin tone detection
            skin_pixels = (
                (r > 60) & (g > 40) & (b > 20) & 
                (np.abs(r - g) > 15) & (r > g) & (g > b) &
                (np.maximum(np.maximum(r, g), b) - np.minimum(np.minimum(r, g), b) > 15)
            )
            
            skin_ratio = np.sum(skin_pixels) / (width * height)
            
            # If significant skin tones detected, likely a face/portrait
            if skin_ratio > 0.1:  # 10% skin pixels
                return True, "Image appears to contain human skin tones"
        
        # Check for signature-like features (thin, dark lines on light background)
        if strong_edges and np.mean(gray_array) > 150:  # Light background with strong edges
            return True, "Image appears to be text or signature-like"
        
        return False, "No human faces or text detected"
        
    except Exception as e:
        print(f"Face/text detection error: {e}")
        return False, "Error in face/text detection"

def preprocess_image(image):
    """Preprocess image for model prediction"""
    try:
        # Convert to RGB if necessary
        if image.mode != 'RGB':
            image = image.convert('RGB')
        
        # Resize for model
        img_resized = image.resize((128, 128))
        img_array = np.array(img_resized) / 255.0
        
        # Expand dimensions for batch
        img_array = np.expand_dims(img_array, axis=0)
        
        return img_array
    except Exception as e:
        raise Exception(f"Error preprocessing image: {str(e)}")

@app.route("/predict", methods=["POST"])
def predict():
    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400
    
    file = request.files["file"]
    
    # Check if file is selected
    if file.filename == '':
        return jsonify({"error": "No file selected"}), 400
    
    # Check file extension
    allowed_extensions = {'png', 'jpg', 'jpeg', 'gif', 'bmp'}
    if '.' not in file.filename or file.filename.split('.')[-1].lower() not in allowed_extensions:
        return jsonify({"error": "Invalid file type. Please upload an image file."}), 400
    
    try:
        # Open image
        image = Image.open(file)
        
        # Basic image validation
        if image.size[0] < 50 or image.size[1] < 50:
            return jsonify({"error": "Image too small. Please upload a larger image."}), 400
        
        # Step 1: Check for obvious non-leaf content (faces, text, signatures)
        has_faces_or_text, face_text_message = detect_faces_or_text(image)
        if has_faces_or_text:
            return jsonify({
                "error": "This appears to be a human face, text, or signature",
                "message": face_text_message,
                "suggestion": "Please upload an image of a plant leaf, not human faces or text"
            }), 400
        
        # Step 2: Comprehensive leaf validation
        is_leaf, message = analyze_image_characteristics(image)
        if not is_leaf:
            return jsonify({
                "error": "This doesn't appear to be a leaf image",
                "message": message,
                "suggestion": "Please upload a clear image of a plant leaf with natural lighting and colors"
            }), 400
        
        # Check if model is loaded
        if model is None:
            return jsonify({"error": "Model not loaded. Please try again later."}), 500
        
        # Preprocess image
        img_array = preprocess_image(image)
        
        # Make prediction
        pred = model.predict(img_array, verbose=0)[0][0]
        
        # Calculate confidence
        confidence = float(pred if pred > 0.5 else 1 - pred)
        status = "Diseased" if pred > 0.5 else "Healthy"
        
        # Prepare response
        result = {
            "disease": status, 
            "confidence": round(confidence, 4),
            "prediction_value": float(pred)
        }
        
        # Add warnings for low confidence
        if confidence < 0.7:
            result["warning"] = "Low confidence prediction"
            result["suggestion"] = "Please upload a clearer image of a single leaf"
        
        print("Prediction result:", result)
        return jsonify(result)
        
    except Exception as e:
        print(f"Prediction error: {str(e)}")
        return jsonify({
            "error": "Error processing image",
            "message": str(e)
        }), 500

@app.route("/health", methods=["GET"])
def health_check():
    status = {
        "status": "healthy" if model is not None else "model_not_loaded",
        "model_loaded": model is not None
    }
    return jsonify(status)

@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Leaf Disease Detection API",
        "endpoints": {
            "POST /predict": "Upload an image for disease detection",
            "GET /health": "Check API health status"
        },
        "notes": "This API only accepts images of plant leaves. Human faces, text, signatures, and other non-leaf images will be rejected."
    })

if __name__ == "__main__":
    app.run(debug=True, host='0.0.0.0', port=5000)