FROM node:22-slim
RUN apt-get update && apt-get install -y --no-install-recommends curl gzip ca-certificates && rm -rf /var/lib/apt/lists/*
WORKDIR /app
RUN curl -sL -o mihomo.gz "https://github.com/MetaCubeX/mihomo/releases/download/v1.19.34/mihomo-linux-amd64-v1.19.34.gz" && gzip -d mihomo.gz && chmod +x mihomo
COPY . .
RUN chmod +x start.sh
EXPOSE 3000
CMD ["sh", "start.sh"]
