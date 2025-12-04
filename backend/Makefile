.PHONY: help build up down logs seed clean restart

help:
	@echo "Riverathon Commands:"
	@echo "  make build     - Build containers"
	@echo "  make up        - Start all services"
	@echo "  make down      - Stop all services"
	@echo "  make seed      - Seed database"
	@echo "  make logs      - View logs"
	@echo "  make clean     - Remove everything"
	@echo "  make restart   - Restart services"
	@echo "  make quickstart - Build, start, and seed"

build:
	docker-compose build

up:
	docker-compose up -d
	@echo "✅ Services started!"
	@echo "🔧 Backend: http://localhost:5000"

down:
	docker-compose down

seed:
	docker-compose --profile setup run --rm seeder
	@echo "✅ Database seeded!"

logs:
	docker-compose logs -f

clean:
	docker-compose down -v
	docker system prune -f

restart:
	docker-compose restart

quickstart: build up
	@echo "⏳ Waiting for services..."
	@sleep 15
	@make seed
	@echo ""
	@echo "🎉 Riverathon is ready!"
	@echo "🔧 API: http://localhost:5000"
	@echo "📊 Test: curl http://localhost:5000/api/health"
