import re
import json
import httpx
from routers.rag import ko_embedding_fn
from routers.rag import chroma_client
from core.config import settings
from schema.chat_schema import SendMessageRequest, SendMessageResponse


class RagService:
    OLLAMA_MODEL = settings.OLLAMA_MODEL
    OLLAMA_URL = settings.OLLAMA_URL

    # http_client를 파라미터로 받음 (main.py lifespan에서 생성한 커넥션 풀)
    async def send_message_to_llm(self, request: SendMessageRequest, http_client: httpx.AsyncClient) -> SendMessageResponse:

        # intent = await self.classify_intent(request.content)
        intent = "CS"

        if intent == "CS":
            context = self.search_context(
                company_code=request.company_code,
                query=request.content
            )
            prompt = self.build_prompt(context, request)

            payload = {
                "model": self.OLLAMA_MODEL,
                "prompt": prompt,
                "format": "json",
                "stream": False
            }

            res = await http_client.post(self.OLLAMA_URL, json=payload, timeout=None)
            result = res.json()
            response_text = result.get("response", "")

            json_match = re.search(r"\{.*\}", response_text, re.DOTALL)
            if json_match:
                try:
                    llm_json = json.loads(json_match.group(0))
                    return SendMessageResponse(
                        ticket_id=request.ticket_id,
                        gubun=llm_json.get("분류", "기타"),
                        message=llm_json.get("답변", response_text)
                    )
                except (json.JSONDecodeError, KeyError):
                    pass

            return SendMessageResponse(
                ticket_id=request.ticket_id,
                gubun="기타",
                message=response_text
            )

    def search_context(self, company_code: str, query: str, n_results: int = 3) -> str:
        collection = chroma_client.get_collection(
            name=f"voc_{company_code}",
            embedding_function=ko_embedding_fn
        )

        results = collection.query(
            query_texts=[query],
            n_results=n_results
        )

        documents = results.get("documents", [[]])[0]
        metadatas = results.get("metadatas", [[]])[0]

        if not documents:
            return "관련된 참고 지침을 찾지 못했습니다."

        context_str = ""
        for i, (doc, meta) in enumerate(zip(documents, metadatas), 1):
            context_str += f"[참고 조각 {i}] 출처: {meta.get('source', 'unknown')} -\n{doc}\n\n"
        return context_str.strip()  # ✅ 버그 1 수정: 루프 밖으로

    def build_prompt(self, context: str, request: SendMessageRequest) -> str:
        system_prompt = """
        너는 고객센터 고객의 소리 처리AI다.
        주어진 정책 문서 바탕으로 고객문의에 답변하고, 문의유형을 분류해.

        반드시 아래 JSON 형식으로만 답변해:
        {"분류": "환불 또는 교환 또는 배송 또는 기타", "답변": "정책에 근거한 답변"}
        """

        user_context = f"""
        [고객정보]
        주문번호: {request.order_no}
        주문상태: {request.order_status}
        상품명: {request.product_name}
        결제금액: {request.total_price}원
        주문날짜: {request.order_date}

        [관련 정책 문서]
        {context}

        [고객문의내용]
        {request.content}
        """

        return system_prompt + "\n\n" + user_context