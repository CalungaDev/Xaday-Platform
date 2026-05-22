.PHONY: dev up down logs db-generate db-migrate db-studio zip

dev:
	pnpm dev

up:
	docker compose up -d

down:
	docker compose down

logs:
	docker compose logs -f

db-generate:
	pnpm db:generate

db-migrate:
	pnpm db:migrate

db-studio:
	pnpm db:studio

zip:
	cd .. && zip -r xaday-platform.zip xaday-platform -x "xaday-platform/node_modules/*" "xaday-platform/.git/*"
