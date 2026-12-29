from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
        # Reads from a .env file if present; ignores unknown keys.
        model_config = SettingsConfigDict(env_file=".env", extra="ignore")
        app_name: str = "LLM playground API"
        environment: str = "development"
        api_v1_prefix: str = "/api/v1"
        # Postgres connection string (overridden by .env in real use).
        database_url: str = "postgresql+psycopg://llm:llm_password@localhost:5455/llm_playground"
        # Gemini API key — read from env (GEMINI_API_KEY). Never commit the real value.
        gemini_api_key: str = ""

settings = Settings()