# Tourism Sentiment Analysis

A web application that classifies tourism reviews into Positive, Neutral, Negative or Invalid sentiment using a locally hosted language model.

## Requirements

- Git
- Docker Desktop (or Docker Engine with Docker Compose)
- Internet connection for initial setup and model downloads

## Setup

Clone the repository, including its Git submodules:

```bash
git clone --recurse-submodules https://github.com/aliasofalias/tourism-review-sentiment.git
cd tourism-review-sentiment
```

Build and start the application:

```bash
docker compose up -d --build
```

On the first launch, Docker builds the application image, starts Ollama, downloads the Qwen 2.5 3B model, and starts the website.

## Usage

Open the application:

http://localhost:3000

Submit a tourism review to receive one of three sentiment classifications:

- Positive
- Neutral
- Negative
- Invalid

## Architecture

- **Luau:** Application logic and request handling.
- **Lute:** Luau runtime.
- **Lynx:** Web framework and HTTP routing.
- **Ollama:** Local language model server.
- **Qwen 2.5 3B:** Sentiment classification model.
- **Docker Compose:** Container orchestration and networking.

## Management

Start the application:

```bash
docker compose up -d
```

Rebuild after changing application code:

```bash
docker compose up -d --build web
```

View application logs:

```bash
docker compose logs -f web
```

View Ollama logs:

```bash
docker compose logs -f ollama
```

Stop the application:

```bash
docker compose down
```

Downloaded models are preserved in a Docker volume when containers are removed.

## Dependencies

Lynx is included as a Git submodule. Clone with `--recurse-submodules` to initialize dependencies automatically.