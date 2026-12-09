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

For the `app` client, send `X-Client-Id: app` to auth endpoints. Keep the
`X-Session-Token` returned by allauth and send it with subsequent requests,
including protected DRF endpoints. The current-user endpoint is
`GET /api/v1/me/`.

The React development origin is allowed by default at `localhost:5173` and
`127.0.0.1:5173`. Set `DJANGO_CORS_ALLOWED_ORIGINS` to a comma-separated list
of exact origins for other environments. Set `DJANGO_SECRET_KEY` and
`DJANGO_ALLOWED_HOSTS` in the environment before deployment. Set
`FRONTEND_BASE_URL` to the deployed client so verification and reset emails
return to the right pages. Replace the console email backend with a real
delivery service before enabling real user registration.
