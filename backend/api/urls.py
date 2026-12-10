from django.urls import path

from accounts.views import CurrentUserView, csrf_cookie

urlpatterns = [
    path('csrf/', csrf_cookie, name='csrf-cookie'),
    path('me/', CurrentUserView.as_view(), name='current-user'),
]
