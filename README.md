# Event Discovery Service

A fullstack service for discovering scientific conferences scraped from WikiCFP.

## Features

- Scrape conferences from WikiCFP
- REST API with search and filtering
- JWT Authentication
- Full frontend with login, register, conference list, search, scrape
- Docker containerization
- CI/CD with GitHub Actions
- Monitoring with Prometheus and Grafana
- Load testing with k6

## Setup

1. Install Python dependencies: `cd backend && pip install -r requirements.txt`
2. Run backend: `cd backend && uvicorn main:app --reload`
3. Run frontend: `cd frontend && python -m http.server 3000`
4. Access frontend at http://localhost:3000
5. API at http://localhost:8000
6. Swagger at http://localhost:8000/docs

## Usage

- Register/Login on the site
- Search conferences
- Scrape data to populate DB
- View conference details

## Docker

For full setup: `docker-compose up --build`

## Load Testing

Use k6 for load testing. Example script in docs/load_test.js