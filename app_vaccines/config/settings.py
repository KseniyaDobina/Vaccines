from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env.docker", env_file_encoding="utf-8")

    PATH_TO_DB: str
    KEYCLOAK_INTERNAL_URL: str
    KEYCLOAK_PUBLIC_URL: str
    KEYCLOAK_REALM: str
    KEYCLOAK_CLIENT_ID: str


settings = Settings() # type: ignore[call-arg] # -- значения приходят из .env, а не из вызова конструктора
