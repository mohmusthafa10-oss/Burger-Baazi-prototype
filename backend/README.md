# Burger Baazi Django backend
Django + Django REST Framework + SQLite. The Django admin is limited operationally to menu items, photos, Chicken/Beef variants and ingredients.
## Windows setup
```powershell
cd backend
py -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
py manage.py makemigrations menu
py manage.py migrate
py manage.py createsuperuser
py manage.py seed_menu
py manage.py setup_menu_admin
py manage.py runserver 8000
```
Admin: http://127.0.0.1:8000/admin/
Create a staff user in Django admin, then assign the **Menu Managers** group. The group has view/add/change permissions for MenuItem, MenuVariant and Ingredient only; it has no delete permissions.
## Public API
- GET /api/menu/ — available menu items, variants and ingredients
- GET /api/menu/<slug>/ — one item
## Admin API
- GET/POST /api/admin/ingredients/
- GET/PUT/PATCH /api/admin/ingredients/<id>/
The public Next.js menu reads the Django API at `NEXT_PUBLIC_API_URL` and falls back to the supplied menu when the backend is offline.
Before deployment set SECRET_KEY from an environment variable, DEBUG=False, ALLOWED_HOSTS, HTTPS, CORS/CSRF origins and persistent media storage.
