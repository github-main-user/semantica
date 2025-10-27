from fastapi import APIRouter
from src.schemas.documents import DocumentModel
from src.services.documents import DocumentService

router = APIRouter(prefix="/documents", tags=["documents"])

document_service = DocumentService("nomic-embed-text")


@router.get("/", response_model=list[DocumentModel])
async def get_documents(query: str):
    results = document_service.search_documents(query)
    return [DocumentModel(content=res) for res in results]


@router.post("/")
async def create_document(payload: DocumentModel):
    document_service.embed_document(payload.content)
    return {"received": payload}
