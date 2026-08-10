from fastapi import APIRouter, Request
from schema.chat_schema import SendMessageRequest, SendMessageResponse
from services.rag_service import RagService

chat_router = APIRouter(prefix="/api/chat", tags=["Chat"])
rag_service = RagService()


@chat_router.post("/sendMessage", response_model=SendMessageResponse)
async def chat(request: Request, payload: SendMessageRequest):
    http_client = request.app.state.http_client
    return await rag_service.send_message_to_llm(payload, http_client)