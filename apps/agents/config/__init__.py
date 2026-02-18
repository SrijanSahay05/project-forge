"""
FORGE — Agents Configuration
Ollama client setup and agent settings.
"""
import os

from langchain_ollama import ChatOllama, OllamaEmbeddings


def get_llm(model: str | None = None, **kwargs) -> ChatOllama:
    """Get a configured Ollama LLM instance."""
    return ChatOllama(
        base_url=os.environ.get("OLLAMA_BASE_URL", "http://host.docker.internal:11434"),
        model=model or os.environ.get("OLLAMA_DEFAULT_MODEL", "llama3.2"),
        **kwargs,
    )


def get_embeddings(model: str | None = None) -> OllamaEmbeddings:
    """Get a configured Ollama embeddings instance."""
    return OllamaEmbeddings(
        base_url=os.environ.get("OLLAMA_BASE_URL", "http://host.docker.internal:11434"),
        model=model or os.environ.get("OLLAMA_EMBEDDING_MODEL", "nomic-embed-text"),
    )


# Agent settings
AGENT_SETTINGS = {
    "max_iterations": 10,
    "max_execution_time": 300,
    "verbose": os.environ.get("DJANGO_ENV", "development") == "development",
}
