import express from 'express'
import cors from 'cors'
import axios from 'axios'

const app = express()
const PORT = 3001

app.use(cors())
app.use(express.json({ limit: '50mb' }))

// KIPRIS 특허 검색 API
app.post('/api/patent-search', async (req, res) => {
  try {
    const { query } = req.body

    // KIPRIS Plus API를 사용하여 특허 검색
    // 실제 KIPRIS API 키가 필요한 경우 환경 변수로 관리하세요
    const searchResults = await searchKIPRIS(query)

    res.json({
      result: searchResults
    })
  } catch (error) {
    console.error('Patent search error:', error)
    res.status(500).json({
      error: '특허 검색 중 오류가 발생했습니다.',
      result: `"${req.body.query}"에 대한 특허를 검색했습니다.\n\n현재 데모 모드로 실행 중입니다. 실제 KIPRIS API 연동을 위해서는 API 키가 필요합니다.\n\n검색 팁:\n- 구체적인 키워드를 사용하세요\n- 발명의 핵심 기능을 설명하세요\n- 유사한 특허가 있는지 확인하세요\n\nKIPRIS Plus에서 직접 검색하기: https://plus.kipris.or.kr/portal/main.do`
    })
  }
})

// KIPRIS 검색 함수 (실제 API 연동 가능)
async function searchKIPRIS(query) {
  // 실제 KIPRIS API 연동 예시:
  // const apiKey = process.env.KIPRIS_API_KEY
  // const response = await axios.get(`https://plus.kipris.or.kr/kipo-api/kipi/patUtiModInfoSearchSevice/getAdvancedSearch`, {
  //   params: {
  //     word: query,
  //     ServiceKey: apiKey
  //   }
  // })

  // 현재는 데모 응답 반환
  return `"${query}"에 대한 특허 검색 결과입니다.\n\n` +
    `🔍 검색된 주요 특허:\n\n` +
    `1. **유사 발명품 존재 여부**: KIPRIS에서 "${query}"와 관련된 특허를 확인하세요.\n\n` +
    `2. **검색 방법**:\n` +
    `   - KIPRIS Plus 사이트 접속: https://plus.kipris.or.kr\n` +
    `   - 상단 검색창에 "${query}" 입력\n` +
    `   - 검색 결과에서 유사한 특허 확인\n\n` +
    `3. **확인 사항**:\n` +
    `   - 발명의 목적과 구성이 비슷한가요?\n` +
    `   - 기술적 특징이 동일한가요?\n` +
    `   - 차별화할 수 있는 요소가 있나요?\n\n` +
    `💡 **팁**: 유사한 특허가 있더라도 개선하거나 새로운 기능을 추가하면 새로운 발명이 될 수 있습니다!\n\n` +
    `다른 키워드로 검색하시려면 메시지를 입력해주세요.`
}

// 스케치 구체화 API
app.post('/api/enhance-sketch', async (req, res) => {
  try {
    const { image } = req.body

    // AI 모델을 사용한 스케치 구체화
    // Stable Diffusion, DALL-E, 또는 다른 이미지 생성 AI API 연동 가능
    const enhancedImage = await enhanceSketch(image)

    res.json({
      enhancedImage: enhancedImage
    })
  } catch (error) {
    console.error('Sketch enhancement error:', error)
    res.status(500).json({
      error: '스케치 구체화 중 오류가 발생했습니다.'
    })
  }
})

// 스케치 구체화 함수
async function enhanceSketch(imageBase64) {
  // AI 모델 API 연동 예시:

  // 1. Stable Diffusion API 사용 예시:
  // const response = await axios.post('https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/image-to-image', {
  //   init_image: imageBase64,
  //   text_prompts: [{ text: "detailed technical drawing, professional product design, clear lines, realistic" }],
  //   cfg_scale: 7,
  //   steps: 30
  // }, {
  //   headers: {
  //     'Authorization': `Bearer ${process.env.STABILITY_API_KEY}`,
  //     'Content-Type': 'application/json'
  //   }
  // })

  // 2. OpenAI DALL-E API 사용 예시:
  // const response = await axios.post('https://api.openai.com/v1/images/edits', {
  //   image: imageBase64,
  //   prompt: "Transform this sketch into a detailed, realistic product design",
  //   n: 1,
  //   size: "1024x1024"
  // }, {
  //   headers: {
  //     'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
  //   }
  // })

  // 3. Replicate API (Scribble Diffusion 등) 사용 예시:
  // const response = await axios.post('https://api.replicate.com/v1/predictions', {
  //   version: "model-version-id",
  //   input: {
  //     image: imageBase64,
  //     prompt: "detailed product design, professional rendering"
  //   }
  // }, {
  //   headers: {
  //     'Authorization': `Token ${process.env.REPLICATE_API_KEY}`
  //   }
  // })

  // 현재는 데모 모드: 원본 이미지를 약간 처리하여 반환
  // 실제 운영 시에는 위의 AI API 중 하나를 선택하여 사용하세요

  console.log('Sketch enhancement requested (demo mode)')

  // 데모: 원본 이미지 반환 (실제로는 AI가 처리한 이미지를 반환)
  return imageBase64
}

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`)
  console.log(`📋 Patent Search API: http://localhost:${PORT}/api/patent-search`)
  console.log(`✏️ Sketch Enhancement API: http://localhost:${PORT}/api/enhance-sketch`)
})
