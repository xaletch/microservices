from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
  model_config = SettingsConfigDict(env_file=".env.development")

  rmq_url: str
  rmq_queue: str = "media.process"
  rmq_result_queue: str = "media.processed"
  minio_endpoint: str
  minio_port: int = 9000
  minio_user: str
  minio_password: str
  minio_use_ssl: bool = False
  avatars_bucket: str = "user-avatars"

settings = Settings()
