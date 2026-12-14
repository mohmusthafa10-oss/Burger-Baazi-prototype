# Burger Baazi Django backend
Django + Django REST Framework + SQLite. The admin is intended only for menu item content, variants/prices, photos and ingredients.
## Windows setup
```powershell
cd backend
py -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
py manage.py migrate
py manage.py createsuperuser
py manage.py seed_menu
py manage.py runserver 8000
```
Admin: http://127.0.0.1:8000/admin/
## Public API
- GET /api/menu/ — available menu items, variants and ingredients
- GET /api/menu/<slug>/ — one item
## Admin API
- GET/POST /api/admin/ingredients/
- GET/PUT/PATCH /api/admin/ingredients/<id>/
Django admin lets staff add/edit menu items, upload their image, manage Chicken/Beef prices and assign ingredients. Use Django Groups and only grant add/change/view permissions for these three menu models; do not grant delete or unrelated permissions.
Before deployment set SECRET_KEY from an environment variable, DEBUG=False, correct ALLOWED_HOSTS, HTTPS, CORS/CSRF origins and persistent media storage.
