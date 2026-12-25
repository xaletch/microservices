from pydantic import BaseModel, Field

class MediaUploaded(BaseModel):
  user_id: str = Field(alias="userId")
  avatar_id: str = Field(alias="avatarId")
  bucket: str
  key: str
