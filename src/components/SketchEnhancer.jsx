import { useState } from 'react'
import axios from 'axios'

function SketchEnhancer() {
  const [originalImage, setOriginalImage] = useState(null)
  const [enhancedImage, setEnhancedImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleFileSelect = (event) => {
    const file = event.target.files[0]
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setOriginalImage(e.target.result)
        setEnhancedImage(null)
        setError(null)
      }
      reader.readAsDataURL(file)
    } else {
      setError('이미지 파일만 업로드 가능합니다.')
    }
  }

  const handleEnhance = async () => {
    if (!originalImage) return

    setLoading(true)
    setError(null)

    try {
      const response = await axios.post('/api/enhance-sketch', {
        image: originalImage
      })

      setEnhancedImage(response.data.enhancedImage)
    } catch (error) {
      console.error('Error enhancing sketch:', error)
      setError('스케치 구체화 중 오류가 발생했습니다. 다시 시도해주세요.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="sketch-container">
      <div className="upload-section">
        <h3>📤 스케치 업로드</h3>
        <p>발명 아이디어를 간단히 스케치해서 업로드하세요</p>
        <input
          type="file"
          className="file-input"
          id="file-input"
          accept="image/*"
          onChange={handleFileSelect}
        />
        <label htmlFor="file-input" className="upload-button">
          파일 선택
        </label>
        {originalImage && (
          <p style={{ marginTop: '10px', color: '#667eea', fontWeight: 'bold' }}>
            ✅ 이미지가 업로드되었습니다!
          </p>
        )}
      </div>

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      {originalImage && (
        <>
          <div className="preview-section">
            <div className="preview-box">
              <h3>원본 스케치</h3>
              <img src={originalImage} alt="Original sketch" />
            </div>

            <div className="preview-box">
              <h3>구체화된 이미지</h3>
              {loading ? (
                <div className="loading">AI가 스케치를 구체화하고 있습니다...</div>
              ) : enhancedImage ? (
                <img src={enhancedImage} alt="Enhanced sketch" />
              ) : (
                <div style={{
                  padding: '40px',
                  textAlign: 'center',
                  color: '#999',
                  border: '2px dashed #ddd',
                  borderRadius: '8px'
                }}>
                  아래 버튼을 눌러 스케치를 구체화하세요
                </div>
              )}
            </div>
          </div>

          <button
            className="enhance-button"
            onClick={handleEnhance}
            disabled={loading}
          >
            {loading ? '구체화 중...' : '🎨 AI로 스케치 구체화하기'}
          </button>
        </>
      )}
    </div>
  )
}

export default SketchEnhancer
