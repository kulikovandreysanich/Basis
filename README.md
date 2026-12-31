# Basis 0.4.4

Автономный сайт для подготовки к зимней сессии МФТИ, группа Б03-603. Скачайте **Basis_0.4.4.html** из [закрытого выпуска](https://github.com/kulikovandreysanich/Basis/releases/tag/v0.4.4) или распакуйте **Basis_0.4.4.zip**. Откройте HTML в современном браузере. Лекции, формулы, рисунки, материалы вариантов и встроенные книги доступны без сети. Для внешних ссылок и обмена прогрессом с GitHub понадобится интернет.

## Перенос прогресса

1. В прежнем файле откройте «Настройки и прогресс» → «Сохранить прогресс». Сохраните JSON отдельно от исходников.
2. В новом файле откройте «Настройки и прогресс» → «Загрузить прогресс». Проверьте знакомую отметку и заметку, прежде чем убирать старую версию.
3. На новом устройстве при необходимости подключите своё приватное хранилище через «Настроить GitHub». Авторизация хранится отдельно. [Инструкция и ограничения синхронизации](audit/SYNC.md).

## Подготовка к сессии

- В «Обзоре» доступны результаты и попытки. Цвета в календаре совпадают с цветами экзаменов. Даты для Б03-603 подтверждены владельцем и доступны для изменения. У каждого дня свой список дел. С 30 декабря по 1 января запланирован отдых. 2 января начинается диагностика по матанализу и геометрии. [План и пересдачи](audit/planner.md).
- Откройте нужный предмет, чтобы запустить карточки или экзамен. Из вопроса можно перейти к месту в лекции. Архив, учебники и записи доступны в библиотеке.
- [Состав выпуска](audit/RELEASE.md) · [Изменения](CHANGELOG.md) · [Матанализ](audit/analysis.md) · [Геометрия](audit/geometry.md) · [Механика](audit/physics.md) · [Английский](audit/english.csv).

## Сборка и проверки

Для сборки нужен Python 3.9+. В Windows используйте `py -3` вместо `python3`. Для тестов нужны Node.js, Python Playwright и Chromium. Запускайте из корня последовательно. Профили браузера изолированы, обмен прогрессом в тестах имитируется.

```sh
python3 build.py --check --zip
python3 -m zipfile -t dist/Basis_0.4.4.zip
node tools/test_content.cjs
node tools/test_analysis_data.cjs
node audit/check-geometry.cjs
node tools/test_sync_records.cjs
python3 tools/test_site.py
python3 tools/test_physics_content.py
python3 tools/test_physics_browser.py
python3 tools/test_programme.py
python3 tools/test_analysis_papers.py
python3 tools/test_planner.py --artifacts audit/planner-qa
python3 tools/test_planner_details.py
python3 tools/test_sync_browser.py
python3 tools/test_release.py
python3 tools/test_catalogue.py
python3 tools/package_audit.py
```

Сборка проверяет контрольную сумму HTML и тождественность файла в ZIP. Результаты находятся в `dist/`. Во время разработки можно запустить `python3 build.py` без проверки эталона. Сводную таблицу удобнее открывать как CSV с разделителем «точка с запятой», кодировка UTF-8.

## Исходники и выпуск

[content](content) содержит лекции, билеты и задачи, [src](src) — интерфейс и обработчики, [assets](assets) — PDF и иллюстрации, [vendor](vendor) — библиотеки формул. [Конспекты](notes/README.md) в формате Markdown обновляются через `python3 tools/export_notes.py`. [Предметные сверки](audit) содержат страницы, номера и ограничения проверки.

Перед новым выпуском сверьте main и последний тег. Обновите VERSION, README и [контрольную сумму](checksums). [GitHub Actions](.github/workflows/release.yml) собирает сайт по новой VERSION в main, проверяет HTML и загружает файлы в приватный выпуск. Сохраняйте закрытый доступ к материалам. Не заменяйте старые теги и не добавляйте файлы прогресса или данные входа в репозиторий.
