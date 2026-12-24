# 🔬 발명 교육 사이트

중학교 발명 단원 수업을 위한 웹 애플리케이션입니다.

## 📋 주요 기능

### 1. 특허 검색 (KIPRIS 연동)
- 채팅 인터페이스로 특허청 데이터베이스 검색
- 학생들이 자신의 아이디어가 이미 존재하는지 확인
- KIPRIS Plus 연동 가능

### 2. 스케치 구체화 (AI 이미지 생성)
- 학생들의 간단한 스케치 업로드
- AI 모델을 통해 스케치를 구체적인 제품 디자인으로 변환
- 다양한 AI 모델 지원 (Stable Diffusion, DALL-E 등)

## 🚀 시작하기

### 필수 요구사항
- Node.js 18 이상
- npm 또는 yarn

### 설치

```bash
# 의존성 설치
npm install
```

### 개발 모드 실행

터미널 2개를 열어서 각각 실행:

```bash
# 터미널 1: 백엔드 서버 실행
npm run server

# 터미널 2: 프론트엔드 개발 서버 실행
npm run dev
```

브라우저에서 `http://localhost:3000` 접속

### 스케치 교체 테스트

의존성을 설치한 뒤 아래 명령을 실행하세요. 테스트가 프런트엔드를 직접 실행하고 스케치 API 응답을 모의하므로 백엔드와 API 키는 필요 없습니다.

```bash
npx playwright install chromium
npm test
```

## 🔧 API 연동 설정

### KIPRIS 특허 검색 API 연동

1. KIPRIS API 키 발급: [KIPRIS 오픈 API](https://www.kipris.or.kr/khome/main.jsp)
2. `.env` 파일 생성 (`.env.example` 참고)
3. `KIPRIS_API_KEY` 설정
4. `server/index.js`의 `searchKIPRIS` 함수에서 실제 API 호출 코드 활성화

### AI 스케치 구체화 API 연동

세 가지 옵션 중 선택:

#### 옵션 1: Stability AI (Stable Diffusion)
- 가장 강력한 이미지 생성 품질
- API 키: [Stability AI Platform](https://platform.stability.ai/)
- 비용: 크레딧 기반

```javascript
// server/index.js의 enhanceSketch 함수에서 Stable Diffusion 코드 활성화
```

#### 옵션 2: OpenAI DALL-E
- 사용하기 쉬운 API
- API 키: [OpenAI Platform](https://platform.openai.com/)
- 비용: API 호출당 과금

```javascript
// server/index.js의 enhanceSketch 함수에서 DALL-E 코드 활성화
```

#### 옵션 3: Replicate (Scribble Diffusion)
- 스케치 특화 모델
- API 키: [Replicate](https://replicate.com/)
- 비용: 실행 시간 기반

```javascript
// server/index.js의 enhanceSketch 함수에서 Replicate 코드 활성화
```

## 📁 프로젝트 구조

```
ai/
├── src/
│   ├── components/
│   │   ├── PatentSearch.jsx     # 특허 검색 컴포넌트
│   │   └── SketchEnhancer.jsx   # 스케치 구체화 컴포넌트
│   ├── App.jsx                   # 메인 앱
│   ├── App.css                   # 스타일
│   └── main.jsx                  # 엔트리 포인트
├── server/
│   └── index.js                  # Express 백엔드 서버
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## 🎨 사용 방법

### 학생용 가이드

#### 특허 검색
1. "📋 특허 검색" 탭 클릭
2. 발명 아이디어 키워드 입력 (예: "자동 물주기 화분")
3. AI 어시스턴트가 검색 방법과 유사 특허 정보 제공
4. KIPRIS Plus에서 직접 확인

#### 스케치 구체화
1. "✏️ 스케치 구체화" 탭 클릭
2. 종이에 발명품 스케치 그리기
3. 스케치를 사진 찍거나 스캔하여 업로드
4. "AI로 스케치 구체화하기" 버튼 클릭
5. AI가 생성한 구체적인 디자인 확인

## 🔐 환경 변수

`.env.example` 파일을 `.env`로 복사하고 API 키를 설정하세요:

```bash
cp .env.example .env
```

## 📝 개발 노트

### 현재 상태
- ✅ 프론트엔드 UI 완성
- ✅ 백엔드 서버 구조 완성
- ⏳ KIPRIS API 연동 (데모 모드)
- ⏳ AI 이미지 생성 API 연동 (데모 모드)

### 데모 모드
API 키 없이도 사이트 구조와 UI를 확인할 수 있습니다. 실제 기능을 사용하려면 위의 API 연동 설정을 완료하세요.

## 🛠️ 기술 스택

- **프론트엔드**: React 18, Vite
- **백엔드**: Node.js, Express
- **스타일링**: CSS3
- **HTTP 클라이언트**: Axios

## 📚 참고 자료

- [KIPRIS Plus](https://plus.kipris.or.kr/portal/main.do) - 특허청 특허정보검색
- [Stability AI](https://platform.stability.ai/) - Stable Diffusion API
- [OpenAI](https://platform.openai.com/) - DALL-E API
- [Replicate](https://replicate.com/) - 다양한 AI 모델 API

## 🎓 교육적 활용

### 수업 활용 예시
1. **발명 아이디어 브레인스토밍** → 특허 검색으로 선행 기술 조사
2. **스케치 작성** → AI로 구체화하여 발표 자료 제작
3. **특허 명세서 작성** → 검색 결과 참고

### 학습 목표
- 선행 기술 조사의 중요성 이해
- 아이디어 시각화 능력 향상
- 발명 프로세스 체험

## 📄 라이선스

MIT License

## 👥 기여

이슈와 풀 리퀘스트는 언제나 환영합니다!
