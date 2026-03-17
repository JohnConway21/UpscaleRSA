"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, UploadCloud, X, Send } from "lucide-react";
import Link from "next/link";
import "./newPost.css";

export default function NewPostPage() {
  const router = useRouter();
  const fileInputRef = useRef(null);
  const [formData, setFormData] = useState({
    type: "post", // 'post' or 'request'
    title: "",
    description: "",
  });
  const [previewImage, setPreviewImage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (event) => {
          setPreviewImage(event.target.result);
        };
        reader.readAsDataURL(file);
      } else {
        alert("Please select a valid image file.");
      }
    }
  };

  const removeImage = () => {
    setPreviewImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // In a real app, this would upload the image to storage and save to a DB
    setTimeout(() => {
      // Simulate successful post
      router.push("/posts");
    }, 1000);
  };

  return (
    <div className="new-post-container fade-in">
      <header className="new-post-header">
        <Link href="/posts" className="icon-btn glass-panel text-secondary">
          <ArrowLeft size={20} />
        </Link>
        <h1>Create Post</h1>
        <div style={{ width: 44 }}></div> {/* Spacer */}
      </header>

      <form className="new-post-form glass-panel" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Post Type</label>
          <div className="radio-group">
            <button
              type="button"
              className={`radio-btn ${formData.type === "post" ? "active" : ""}`}
              onClick={() => setFormData({ ...formData, type: "post" })}
            >
              Offering an Item
            </button>
            <button
              type="button"
              className={`radio-btn ${formData.type === "request" ? "active" : ""}`}
              onClick={() => setFormData({ ...formData, type: "request" })}
            >
              Requesting an Item
            </button>
          </div>
        </div>

        <div className="form-group">
          <label>Photo (Optional)</label>
          
          {!previewImage ? (
            <div 
              className="upload-area glass-panel"
              onClick={() => fileInputRef.current?.click()}
            >
              <UploadCloud size={48} className="text-secondary mb-2" />
              <p className="upload-text">Click to upload from photos</p>
              <p className="upload-subtext">JPG, PNG or WEBP (max 5MB)</p>
            </div>
          ) : (
            <div className="image-preview-container">
              <img src={previewImage} alt="Preview" className="image-preview" />
              <button 
                type="button" 
                className="remove-image-btn" 
                onClick={removeImage}
              >
                <X size={16} />
              </button>
            </div>
          )}
          
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleImageChange}
            accept="image/png, image/jpeg, image/webp" 
            className="hidden-input"
          />
        </div>

        <div className="form-group">
          <label>Title</label>
          <input 
            type="text" 
            className="input-glass" 
            placeholder={formData.type === "post" ? "e.g., Mint Condition Cardboard Boxes" : "e.g., Looking for Glass Jars"}
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
            maxLength={60}
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea 
            className="input-glass textarea-glass" 
            placeholder="Describe the condition, quantity, and any pickup details..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
            rows={5}
            maxLength={500}
          />
        </div>

        <div className="form-actions">
          <button 
            type="submit" 
            className={`btn-primary submit-btn ${isSubmitting ? 'submitting' : ''}`}
            disabled={isSubmitting || !formData.title || !formData.description}
          >
            {isSubmitting ? (
              "Posting to Community..."
            ) : (
              <>
                <Send size={18} /> Publish {formData.type === 'post' ? 'Offer' : 'Request'}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
