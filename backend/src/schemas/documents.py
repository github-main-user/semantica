from pydantic import BaseModel


class DocumentModel(BaseModel):
    content: str
