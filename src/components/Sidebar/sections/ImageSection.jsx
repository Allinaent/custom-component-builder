import { useState, useRef } from 'react';
import { useComponent } from '../../../context/ComponentContext';
import './Section.css';

function ImageSection() {
  const { styles, updateStyles } = useComponent();
  const { image } = styles;
  const fileInputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFileUpload = (file) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        updateStyles('image', 'src', e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleInputChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFileUpload(e.target.files[0]);
    }
  };

  const handleRemoveImage = () => {
    updateStyles('image', 'src', null);
    updateStyles('image', 'alt', '');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleUrlInput = (url) => {
    updateStyles('image', 'src', url);
  };

  return (
    <div className="section">
      <h3 className="section-title">Image 设置</h3>

      <div className="section-group">
        <h4 className="group-title">Upload Image</h4>
        <div
          className={`upload-area ${dragActive ? 'drag-active' : ''} ${image.src ? 'has-image' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          {image.src ? (
            <div className="image-preview">
              <img src={image.src} alt={image.alt} />
              <button className="remove-image-btn" onClick={handleRemoveImage}>
                ✕ 移除图片
              </button>
            </div>
          ) : (
            <div className="upload-placeholder">
              <div className="upload-icon">📁</div>
              <p>拖拽图片到此处或点击上传</p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleInputChange}
              />
            </div>
          )}
        </div>
      </div>

      <div className="section-group">
        <h4 className="group-title">Image URL</h4>
        <input
          type="url"
          value={image.src || ''}
          onChange={(e) => handleUrlInput(e.target.value)}
          placeholder="输入图片 URL..."
          className="full-width-input"
        />
      </div>

      <div className="section-group">
        <h4 className="group-title">Alt Text</h4>
        <input
          type="text"
          value={image.alt}
          onChange={(e) => updateStyles('image', 'alt', e.target.value)}
          placeholder="图片描述文字..."
          className="full-width-input"
        />
      </div>

      <div className="section-group">
        <h4 className="group-title">Object Fit</h4>
        <div className="button-group">
          {['cover', 'contain', 'fill', 'none', 'scale-down'].map((fit) => (
            <button
              key={fit}
              className={`toggle-btn ${image.objectFit === fit ? 'active' : ''}`}
              onClick={() => updateStyles('image', 'objectFit', fit)}
            >
              {fit}
            </button>
          ))}
        </div>
      </div>

      <div className="section-group">
        <h4 className="group-title">Background Position</h4>
        <div className="button-group">
          {['center', 'top', 'bottom', 'left', 'right'].map((pos) => (
            <button
              key={pos}
              className={`toggle-btn ${image.backgroundPosition === pos ? 'active' : ''}`}
              onClick={() => updateStyles('image', 'backgroundPosition', pos)}
            >
              {pos}
            </button>
          ))}
        </div>
      </div>

      <div className="section-group">
        <h4 className="group-title">Background Repeat</h4>
        <div className="button-group">
          {['no-repeat', 'repeat', 'repeat-x', 'repeat-y'].map((repeat) => (
            <button
              key={repeat}
              className={`toggle-btn ${image.backgroundRepeat === repeat ? 'active' : ''}`}
              onClick={() => updateStyles('image', 'backgroundRepeat', repeat)}
            >
              {repeat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ImageSection;
