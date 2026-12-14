# Burger Baazi — Next.js + Django
Next.js 15, React 19, TypeScript, GSAP, ScrollTrigger and Lenis for the public website. Django REST Framework + SQLite for menu administration.
## Frontend
```bash
npm install
npm run dev
```
Open http://localhost:3000.
## Backend (Windows)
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
The official supplied menu is seeded as 11 items with Chicken/Beef variants and item ingredients. Chota Baazi Special has Chicken pricing only, matching the supplied menu.
The public menu reads Django's API at `NEXT_PUBLIC_API_URL` and keeps the supplied menu as a fallback. The Location section and footer use the owner's Google Maps share URL. The embedded map is a general Burger Baazi map search; use the exact share link for directions.
Production checklist: environment-based SECRET_KEY, DEBUG=False, ALLOWED_HOSTS, HTTPS, persistent media and API URL configuration.
