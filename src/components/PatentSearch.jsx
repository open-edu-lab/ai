import { useState, useRef, useEffect } from 'react'
import axios from 'axios'

function PatentSearch() {
  const [messages, setMessages] = useState([
    {
      type: 'assistant',
      content: '안녕하세요! 특허청(KIPRIS)에 등록된 발명품을 검색해드립니다. 어떤 발명품을 찾고 계신가요? 예: "스마트폰 거치대", "자동 물주기 화분" 등'
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || loading) return

    const userMessage = input.trim()
    setInput('')
    setMessages(prev => [...prev, { type: 'user', content: userMessage }])
    setLoading(true)

    try {
      const response = await axios.post('/api/patent-search', {
        query: userMessage
      })

      setMessages(prev => [...prev, {
        type: 'assistant',
        content: response.data.result
      }])
    } catch (error) {
      console.error('Error searching patents:', error)
      setMessages(prev => [...prev, {
        type: 'system',
        content: '검색 중 오류가 발생했습니다. 다시 시도해주세요.'
      }])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="chat-container">
      <div className="chat-messages">
        {messages.map((message, index) => (
          <div key={index} className={`message ${message.type}`}>
            {message.content}
          </div>
        ))}
        {loading && (
          <div className="message assistant">
            <div className="loading">검색 중...</div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-container">
        <input
          type="text"
          className="chat-input"
          placeholder="발명품 이름이나 키워드를 입력하세요..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={loading}
        />
        <button
          className="send-button"
          onClick={handleSend}
          disabled={loading || !input.trim()}
        >
          전송
        </button>
      </div>
    </div>
  )
}

export default PatentSearch
