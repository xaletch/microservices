FROM python:3.15.3-slim

COPY --from=ghcr.io/astral-sh/uv:0.14.0 /uv /bin/uv

WORKDIR /app

COPY pyproject.toml uv.lock ./
RUN uv sync --locked --no-dev --no-install-project

COPY src ./src

ENV PATH="/app/.venv/bin:$PATH" PYTHONUNBUFFERED=1
USER nobody

CMD ["python", "src/main.py"]
