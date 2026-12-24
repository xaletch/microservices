from pydantic import BaseModel, Field

class MediaUploaded(BaseModel):
  user_id: str = Field(alias="userId")
  bucket: str
  key: str
