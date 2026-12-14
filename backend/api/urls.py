from django.urls import path, include

from accounts.views import CurrentUserView, csrf_cookie

urlpatterns = [
    path('csrf/', csrf_cookie, name='csrf-cookie'),
    path('me/', CurrentUserView.as_view(), name='current-user'),
    # The package router has an empty prefix, so mount it at the singular API path.
    path("package/", include("packages.urls")),
]
