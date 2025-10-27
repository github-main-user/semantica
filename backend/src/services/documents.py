from langchain_core.documents import Document
from langchain_core.vectorstores import InMemoryVectorStore
from langchain_ollama import OllamaEmbeddings


class DocumentService:
    def __init__(self, model: str) -> None:
        self._embeddings = OllamaEmbeddings(model=model)
        self._vector_store = InMemoryVectorStore(self._embeddings)

    def embed_document(self, text: str) -> None:
        document = Document(page_content=text)
        self._vector_store.add_documents([document])

    def search_documents(self, query: str) -> list[str]:
        return [doc.page_content for doc in self._vector_store.similarity_search(query)]
