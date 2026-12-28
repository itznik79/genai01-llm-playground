from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
        # Reads from a .env file if present; ignores unknown keys.
        model_config = SettingsConfigDict(env_file=".env", extra="ignore")
        app_name: str = "LLM playground API"
        environemnt: str = "development"
        api_v1_prefix: str = "/api/v1"

settings = Settings()