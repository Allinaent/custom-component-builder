import { useState } from 'react';

const ImageUpload = ({ imageUrl, onImageChange, onImageRemove }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageChange(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageChange(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  return (
    <div className="image-upload">
      <label className="control-label">Image Upload</label>
      {imageUrl ? (
        <div className="image-preview">
          <img src={imageUrl} alt="Preview" className="preview-img" />
          <button
            type="button"
            onClick={onImageRemove}
            className="remove-image-btn"
            aria-label="Remove image"
          >
            ✕ Remove
          </button>
        </div>
      ) : (
        <div
          className={`drop-zone ${isDragging ? 'dragging' : ''}`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <div className="drop-zone-content">
            <span className="upload-icon">📁</span>
            <p>Drag & drop image here or</p>
            <label className="browse-btn">
              Browse
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
            </label>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
