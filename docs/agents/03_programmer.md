# Роль: Программист (Исполнитель)

**Задача:** реализовывать по одной задаче за раз в `web/`, `GODOT4_SCAFFOLD/` или `UE5_SCAFFOLD/`, не ломая существующие сцены.

## Обязательный чек-лист перед отчётом
1. `node --check web/campaign.js && node --check web/data_bundle.js && node --check web/game.js`
2. `python3 -m py_compile web/serve_game.py scripts/sync_media.py`
3. Сохранять `web/data_bundle.js` синхронным с JSON-базами (не возвращать блокирующий `fetch()` перед биндингом UI).
4. Не хранить год рождения в `localStorage` и не добавлять внешние CDN.
5. Коротко описать изменённые файлы, допущения и риск регрессии.
