from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

#커넥션 풀 관련
from contextlib import asynccontextmanager
import httpx

from routers.rag import rag_router
from routers.chat import chat_router

@asynccontextmanager
async def lifespan(app:FastAPI):
    app.state.http_client = httpx.AsyncClient(
        timeout = httpx.Timeout(120.0),
        limits=httpx.Limits(
            max_connections = 20,
            max_keepalive_connections=10
        )
    )
    print("HTTP 커넥션 풀 생성")
    yield

    await app.state.http_client.aclose()
    print("HTTP 커넥션 풀 종료")

app = FastAPI(title="VOC AI Service", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins = ["http://localhost:8080"],
    allow_credentials = True,
    allow_methods = ["*"],
    allow_headers=["*"],
)

app.include_router(rag_router)
app.include_router(chat_router)

@app.get("/")
async def root():
    return {"message": "VOC AI Service is running!"}