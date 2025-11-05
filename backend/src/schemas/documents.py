from pydantic import BaseModel


class DocumentModel(BaseModel):
    id: str | None
    content: str
