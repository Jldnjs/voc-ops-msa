<h1>🎙️ VOC Ops MSA (고객의 소리 통합 관리 및 AI 분석 시스템)</h1>
<br><br>
<h2>📖 프로젝트 요약</h2>
<p>고객의 문의(VOC) 및 티켓을 효율적으로 관리하고, LLM을 활용해 문의 내용을 분석하거나 답변을 추천해주는 MSA(Microservices Architecture) 기반의 서비스입니다. 기존의 Java/Spring 기반의 안정적인 비즈니스 처리 환경에, Python/FastAPI 기반의 AI 특화 서비스를 분리 및 연동하여 확장성 높은 아키텍처로 설계했습니다.</p>

<h2>왜 MSA 구조로 분리했는가?</h2>
<ul>
  <li>
    기술적 장점 결합: 트랜잭션 관리와 비즈니스 로직 처리에 강력한 Java/Spring의 장점과, 풍부한 AI/ML 생태계를 가진 Python/FastAPI의 장점을 각각 활용하기 위해 서비스를 분리했습니다.
  </li>
  <li>
    장애 격리: AI 모델 추론 시 리소스 사용량 급증이나 장애가 발생하더라도, 고객 문의 접수와 같은 핵심 비즈니스(Java/Spring)는 중단 없이 독립적으로 정상 작동하도록 설계했습니다.
  </li>
</ul>


<h2>🛠 주요 기술 스택</h2>
Backend (Core Service)
<ul>
  <li>Language & Framework: Java, Spring Boot</li>
  <li>Role: 티켓 생성, 접수, 상태 변경 등 핵심 비즈니스 로직 및 데이터베이스 트랜잭션 처리</li>
</ul>
AI & Data (AI Service)
<ul>
  <li>
    Language & Framework: Python, FastAPI
  </li>
  <li>
    LLM & RAG: LangChain, SentenceTransformers
  </li>
  <li>
    Vector DB: ChromaDB
  </li>
  <li>
    Role: AI 챗봇 답변 생성, 문서(PDF 등) 임베딩
  </li>
</ul>
Architecture & Communication
<ul>
  <li>
    MSA (Microservices Architecture): Core 비즈니스 레이어와 AI 추론 레이어의 분리
  </li>
  <li>
    Communication: REST API 연동, FastAPI 비동기 HTTP 커넥션 풀링(AsyncContextManager) 적용
  </li>
</ul>

<h2>✨ 주요 기능</h2>
1. VOC 티켓 생애주기 관리 (Core)
<ul>
  <li>고객의 접수부터 처리 완료까지 상태별(접수, 진행중, 완료 등) 티켓 프로세스를 안정적으로 처리합니다.</li></ul>
2. RAG 기반 유사 답변 추천 (AI)
<ul><li>사내 규정을 ChromaDB에 벡터화하여 저장합니다.</li>
<li>신규 문의 발생 시, 기존 유사 사례를 검색하여 고객에게 LLM이 요약한 맞춤형 가이드 답변을 제공합니다.</li></ul>
3. 사용자 맞춤형 AI 챗봇 (AI)
<ul>
<li>LangChain을 활용해 대화 문맥을 기억하고 유지하는 챗봇 인터페이스를 제공하여 사용자의 문제 해결을 돕습니다.</li></ul>
4. 비동기 통신 최적화
<ul>
<li>LLM 응답 대기로 인한 서버 병목을 방지하기 위해 FastAPI 내부에 HTTP Async Client 커넥션 풀을 구성하여 트래픽 안정성을 확보했습니다.</li></ul>
