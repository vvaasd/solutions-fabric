IMAGE_NAME=vvaas/vibecoding
TAG=latest
CONTAINER_NAME=vibecoding

.PHONY: build build-no-cache run stop rm restart clean logs release

# --- Сборка и Пуш ---
build:
	docker build \
		-t $(IMAGE_NAME):$(TAG) .

build-no-cache:
	docker build --no-cache \
		-t $(IMAGE_NAME):$(TAG) .

push:
	docker push $(IMAGE_NAME):$(TAG)

release: build push

# --- Запустить контейнер ---
run:
	docker run -d \
		--name $(CONTAINER_NAME) \
		-p 8002:8002 \
		--env-file .env \
		$(IMAGE_NAME):$(TAG)

# Остановить контейнер
stop:
	docker stop $(CONTAINER_NAME) || true

# Удалить контейнер
rm:
	docker rm $(CONTAINER_NAME) || true

# Посмотреть логи (полезно после запуска в фоне)
logs:
	docker logs -f $(CONTAINER_NAME)

# Перезапуск (стоп -> удаление -> билд -> запуск)
restart: stop rm run

# Полная очистка: остановить и удалить контейнер + удалить образ
clean: stop rm
	docker rmi $(IMAGE_NAME):$(TAG) || true
