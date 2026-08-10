from pydantic_settings import BaseSettings,SettingsConfigDict

class Settings(BaseSettings):
    OLLAMA_URL:str = "http://localhost:11434/api/generate"
    OLLAMA_MODEL:str = "gemma4:31b-cloud"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore"
    )

    
settings = Settings()