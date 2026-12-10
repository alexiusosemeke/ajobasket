import json

from allauth.account.models import EmailAddress
from django.contrib.auth import get_user_model
from django.test import TestCase

from allauth.headless.account.inputs import SignupInput

from .models import Profile


class HeadlessSignupTests(TestCase):
    def test_signup_exposes_custom_user_names(self):
        form = SignupInput()

        self.assertIn("first_name", form.fields)
        self.assertIn("last_name", form.fields)

    def test_headless_signup_saves_custom_names_and_profile(self):
        response = self.client.post(
            "/_allauth/app/v1/auth/signup",
            data=json.dumps(
                {
                    "first_name": "Ayo",
                    "last_name": "Bello",
                    "email": "ayo@example.com",
                    "password": "A-long-password-123!",
                }
            ),
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 401)
        user = get_user_model().objects.get(email="ayo@example.com")
        self.assertEqual(user.full_name, "Ayo Bello")
        self.assertTrue(Profile.objects.filter(user=user).exists())
        self.assertTrue(response.json()["meta"]["session_token"])

    def test_new_user_receives_profile(self):
        user = get_user_model().objects.create_user(
            email="new-user@example.com",
            password="A-long-password-123!",
        )

        self.assertTrue(Profile.objects.filter(user=user).exists())


class HeadlessAuthenticationTests(TestCase):
    def test_browser_login_session_authenticates_current_user_endpoint(self):
        user = get_user_model().objects.create_user(
            email="verified@example.com",
            password="A-long-password-123!",
        )
        EmailAddress.objects.create(
            user=user,
            email=user.email,
            verified=True,
            primary=True,
        )

        login_response = self.client.post(
            "/_allauth/browser/v1/auth/login",
            data=json.dumps({"email": user.email, "password": "A-long-password-123!"}),
            content_type="application/json",
        )

        self.assertEqual(login_response.status_code, 200)
        self.assertIn("sessionid", login_response.cookies)
        current_user_response = self.client.get("/api/v1/me/")
        self.assertEqual(current_user_response.status_code, 200)
        self.assertEqual(current_user_response.json()["email"], user.email)
