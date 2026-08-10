import chromadb, os, tempfile
from fastapi import APIRouter, UploadFile, File, Form
from chromadb.utils.embedding_functions import SentenceTransformerEmbeddingFunction
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter

rag_router = APIRouter(prefix="/api/rag", tags=["RAG"])

CHROMA_PATH = "../chroma_storage"
chroma_client = chromadb.PersistentClient(path=CHROMA_PATH)

ko_embedding_fn = SentenceTransformerEmbeddingFunction(
    model_name="jhgan/ko-sroberta-multitask"
)

@rag_router.post("/upload")
async def upload_document(
    company_code:str = Form(...),
    file:UploadFile = File(...)):
    with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as tmp:
        tmp.write(await file.read())
        tmp_path = tmp.name
    
    # 텍스트 추출/청킹
    loader = PyPDFLoader(tmp_path)
    pages = loader.load()

    splitter = RecursiveCharacterTextSplitter(chunk_size = 500,chunk_overlap=50)
    chunks = splitter.split_documents(pages)

    # 컬렉션 분리해서 저장
    collection = chroma_client.get_or_create_collection(
        name=f"voc_{company_code}",
        embedding_function = ko_embedding_fn
    )

    collection.add(
        documents =[c.page_content for c in chunks],
        ids=[f"{file.filename}_{i}" for i in range(len(chunks))],
        metadatas=[{"source":file.filename, "company_code":company_code} for _ in range(len(chunks))]
    )

    os.unlink(tmp_path)

    return{
        "message":f"{file.filename} 등록 완료",
        "company_code":company_code,
        "chunks":len(chunks)
    }
