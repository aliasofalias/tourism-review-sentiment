
FROM ghcr.io/luau-lang/lute:1.0.0

WORKDIR /app

COPY . .

EXPOSE 3000

CMD ["run", "main.luau"]
