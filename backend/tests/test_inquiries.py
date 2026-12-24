from datetime import timedelta

import pytest
from django.utils import timezone
from rest_framework.test import APIClient

from apps.inquiries.models import Inquiry

pytestmark = pytest.mark.django_db


def valid_payload(**overrides):
    payload = {
        "first_name": "Camille",
        "last_name": "Martin",
        "email": "camille@example.com",
        "phone": "+41 79 000 00 00",
        "event_type": "wedding",
        "event_date": (timezone.localdate() + timedelta(days=60)).isoformat(),
        "portions": 80,
        "location": "Fribourg",
        "description": "Un gâteau floral pour une célébration familiale.",
        "budget": "À définir ensemble",
        "preferred_contact": "email",
        "privacy_consent": True,
    }
    return payload | overrides


def test_public_inquiry_creates_reference_and_starts_new():
    response = APIClient().post("/api/inquiries/", valid_payload(), format="json")

    assert response.status_code == 201
    inquiry = Inquiry.objects.get()
    assert response.data["reference"] == inquiry.reference
    assert inquiry.reference.startswith("RS-")
    assert inquiry.status == Inquiry.Status.NEW
    assert inquiry.privacy_consent_at is not None
    assert "status" not in response.data


def test_inquiry_requires_privacy_consent():
    response = APIClient().post(
        "/api/inquiries/",
        valid_payload(privacy_consent=False),
        format="json",
    )

    assert response.status_code == 400
    assert "privacy_consent" in response.data
    assert Inquiry.objects.count() == 0


def test_inquiry_rejects_past_event_date_and_honeypot():
    client = APIClient()
    past_date = (timezone.localdate() - timedelta(days=1)).isoformat()

    past_response = client.post(
        "/api/inquiries/",
        valid_payload(event_date=past_date),
        format="json",
    )
    spam_response = client.post(
        "/api/inquiries/",
        valid_payload(website="https://spam.example"),
        format="json",
    )

    assert past_response.status_code == 400
    assert spam_response.status_code == 400
    assert Inquiry.objects.count() == 0
