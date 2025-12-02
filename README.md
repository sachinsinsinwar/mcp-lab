# MCP Lab (observability)

This repository contains a small observability lab with:
- sample-app (Node.js + Express + prom-client)
- Prometheus
- Grafana
- node-exporter

Paths:
- sample-app: ./sample-app
- monitoring: ./monitoring

Ports (host -> container):
- Sample app: 7080 -> 8080
- Prometheus UI: 9200 -> 9090
- Grafana UI: 3200 -> 3000
- Node Exporter: 9100 -> 9100

Quick start (run inside Ubuntu WSL where Docker is available):
cd ~/projects/mcp-lab/monitoring
# If your system uses docker-compose:
docker-compose up -d --build --remove-orphans
# or with Docker's built-in compose:
docker compose up -d --build --remove-orphans

Grafana: http://localhost:3200 (admin/admin123)
Prometheus: http://localhost:9200
Sample app: http://localhost:7080
Metrics: http://localhost:7080/metrics
