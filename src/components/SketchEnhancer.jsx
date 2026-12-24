import { useEffect, useRef, useState } from 'react'
import axios from 'axios'

function SketchEnhancer() {
  const [originalImage, setOriginalImage] = useState(null)
  const [enhancedImage, setEnhancedImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // 파일을 읽는 동안은 FileReader, 구체화 요청 중에는 AbortController를 보관합니다.
  const pending = useRef(null)
  useEffect(() => () => {
    pending.current?.abort()
    pending.current = null
  }, [])

  const handleFileSelect = (event) => {
    const file = event.target.files[0]
    if (!file) return
    event.target.value = ''
    pending.current?.abort()
    pending.current = null
    setLoading(false)
    setOriginalImage(null)
    setEnhancedImage(null)
    setError(null)

    if (!file.type.startsWith('image/')) {
      setError('이미지 파일만 업로드 가능합니다.')
      return
    }

    const reader = new FileReader()
    pending.current = reader
    reader.onload = () => {
      if (pending.current !== reader) return
      pending.current = null
      setOriginalImage(reader.result)
    }
    reader.onerror = () => {
      if (pending.current !== reader) return
      pending.current = null
      setError('파일을 읽을 수 없습니다. 다시 선택해 주세요.')
    }
    reader.readAsDataURL(file)
  }

  const handleEnhance = async () => {
    if (!originalImage || pending.current) return

    const controller = new AbortController()
    pending.current = controller
    setLoading(true)
    setError(null)

    try {
      const response = await axios.post('/api/enhance-sketch', {
        image: originalImage
      }, { signal: controller.signal })

      if (!controller.signal.aborted) setEnhancedImage(response.data.enhancedImage)
    } catch (error) {
      if (controller.signal.aborted) return
      console.error('Error enhancing sketch:', error)
      setError('스케치 구체화 중 오류가 발생했습니다. 다시 시도해주세요.')
    } finally {
      if (pending.current === controller) {
        pending.current = null
        setLoading(false)
      }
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
        <div className="error" role="alert">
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
