# AjoBasket API

## Run locally

```sh
cd backend
. .venv/bin/activate
python manage.py migrate
python manage.py runserver
```

```sh
cd backend
cd requirements
pip freeze > requirements.txt
cd ../
```

Authentication is provided by django-allauth's headless API at `/_allauth/`.
The API supports email/password sign-up and login, email confirmation, logout,
password reset, and authenticated account access. Email is written to the
console during local development.

The React browser client uses `/_allauth/browser/v1/`. It keeps authentication
in Django's session cookie and sends the CSRF token in `X-CSRFToken` on
write requests. `GET /api/v1/csrf/` initializes the CSRF cookie and returns a
masked token for the SPA. The current-user endpoint is `GET /api/v1/me/`.

The non-browser `app` client remains available at `/_allauth/app/v1/`; it uses
the `X-Session-Token` header returned by allauth instead of browser cookies.

The React development origin is allowed by default at `localhost:5173` and
`127.0.0.1:5173`. Set `DJANGO_CORS_ALLOWED_ORIGINS` to a comma-separated list
of exact origins for other environments. These origins are also trusted for
CSRF checks unless `DJANGO_CSRF_TRUSTED_ORIGINS` is set separately. For
production, set `DJANGO_COOKIE_SECURE=true` to require HTTPS for session and
CSRF cookies. If the frontend and backend are subdomains of one site, set
`DJANGO_COOKIE_DOMAIN` to their shared parent domain. Set `DJANGO_SECRET_KEY` and
`DJANGO_ALLOWED_HOSTS` in the environment before deployment. Set
`FRONTEND_BASE_URL` to the deployed client so verification and reset emails
return to the right pages. Replace the console email backend with a real
delivery service before enabling real user registration.

The React app provides `/auth/login`, `/auth/signup`,
`/auth/verify-email` for entering an email verification code,
`/auth/password/reset`, and
`/auth/password/reset/:key` for the allauth email flows, plus `/account` for
the signed-in user's account details. Set `VITE_API_BASE_URL` to the backend
origin when it is not available at `http://localhost:8000`.
