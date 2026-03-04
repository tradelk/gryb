# Gryb — определитель грибов

Веб-приложение: загружаете фото гриба, Gemini API возвращает название, описание и тип (съедобный / условно-съедобный / несъедобный / ядовитый). Есть выбор модели.

## Локальный запуск

1. Клонируйте репозиторий и перейдите в папку:
   ```bash
   git clone https://github.com/ВАШ_ЛОГИН/gryb.git
   cd gryb
   ```

2. Установите зависимости:
   ```bash
   npm install
   ```

3. Создайте файл `.env` из примера и подставьте ключ [Google AI Studio](https://aistudio.google.com/):
   ```bash
   cp .env.example .env
   # Отредактируйте .env: GEMINI_API_KEY=ваш_ключ
   ```

4. Запустите через Netlify CLI (функции и статика):
   ```bash
   npx netlify dev
   ```
   Откройте в браузере адрес, который покажет CLI (обычно http://localhost:8888).

## Деплой на Netlify

1. Залейте проект на GitHub (см. ниже).

2. В [Netlify](https://app.netlify.com): **Add new site** → **Import an existing project** → выберите GitHub и репозиторий `gryb`.

3. Настройки сборки оставьте по умолчанию (или укажите):
   - **Build command:** пусто или `npm install`
   - **Publish directory:** `public`
   - В `netlify.toml` уже заданы `publish` и `functions`.

4. **Environment variables:** в настройках сайта добавьте переменную:
   - **Key:** `GEMINI_API_KEY`
   - **Value:** ваш ключ из Google AI Studio

5. Нажмите **Deploy**. После деплоя форма будет доступна по адресу вашего сайта.

## Загрузка на GitHub

1. На GitHub создайте новый репозиторий (например, `gryb`), без README и .gitignore.

2. В папке проекта выполните:
   ```bash
   cd gryb
   git init
   git add .
   git commit -m "Initial commit: Gryb — определитель грибов на Netlify"
   git branch -M main
   git remote add origin https://github.com/ВАШ_ЛОГИН/gryb.git
   git push -u origin main
   ```
   Подставьте вместо `ВАШ_ЛОГИН` свой логин GitHub.

3. Файл `.env` в репозиторий не попадёт (он в `.gitignore`). Ключ `GEMINI_API_KEY` задаётся только в Netlify (Environment variables).

## Предупреждение

Результат носит ознакомительный характер. Не употребляйте грибы в пищу только на основе этого определения.
