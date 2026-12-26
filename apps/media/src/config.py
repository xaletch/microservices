from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
  model_config = SettingsConfigDict(env_file=".env.development")

  rmq_url: str
  rmq_queue: str = "media.process"
  rmq_result_queue: str = "media.processed"
  s3_endpoint: str
  s3_region: str
  s3_access_key: str
  s3_secret_key: str
  s3_force_path_style: bool = True
  avatars_bucket: str = "user-avatars"

settings = Settings()
