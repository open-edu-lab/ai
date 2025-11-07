import { useState } from 'react'
import PatentSearch from './components/PatentSearch'
import SketchEnhancer from './components/SketchEnhancer'

function App() {
  const [activeTab, setActiveTab] = useState('patent')

  return (
    <div className="app">
      <div className="header">
        <h1>🔬 발명 교육 사이트</h1>
        <p>특허 검색과 스케치 구체화를 통해 창의적인 발명을 시작하세요!</p>
      </div>

      <div className="tabs">
        <button
          className={`tab-button ${activeTab === 'patent' ? 'active' : ''}`}
          onClick={() => setActiveTab('patent')}
        >
          📋 특허 검색
        </button>
        <button
          className={`tab-button ${activeTab === 'sketch' ? 'active' : ''}`}
          onClick={() => setActiveTab('sketch')}
        >
          ✏️ 스케치 구체화
        </button>
      </div>

      <div className="content">
        {activeTab === 'patent' ? <PatentSearch /> : <SketchEnhancer />}
      </div>
    </div>
  )
}

export default App
