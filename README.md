# Riverathon 1.0 – National River Infrastructure Dashboard

Backend: Python Flask + Postgres  
Frontend: React + Vite  
LiDAR: laspy + rasterio + DEM processing

## Structure
- backend – Flask API, database models, seed scripts, LiDAR tools
- frontend – React dashboard, map UI, analytics

## Quickstart
docker compose up -d
npm install --prefix frontend
npm run dev --prefix frontend
