import uuid

from django.db import models
from django.utils import timezone


class Inquiry(models.Model):
    class EventType(models.TextChoices):
        WEDDING = "wedding", "Mariage"
        CORPORATE = "corporate", "Événement d’entreprise"
        BIRTHDAY = "birthday", "Anniversaire"
        FAMILY = "family", "Fête de famille"
        OTHER = "other", "Autre occasion"

    class PreferredContact(models.TextChoices):
        EMAIL = "email", "E-mail"
        PHONE = "phone", "Téléphone"

    class Status(models.TextChoices):
        NEW = "new", "Nouveau"
        UNDER_REVIEW = "under_review", "À examiner"
        AWAITING_INFORMATION = "awaiting_information", "En attente d’informations"
        MEETING_PLANNED = "meeting_planned", "Rendez-vous prévu"
        ACCEPTED_FOR_QUOTATION = "accepted_for_quotation", "Accepté pour devis"
        DECLINED = "declined", "Refusé"
        CONVERTED = "converted", "Converti en devis"

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    reference = models.CharField(max_length=35, unique=True, editable=False)
    first_name = models.CharField(max_length=80)
    last_name = models.CharField(max_length=80)
    email = models.EmailField()
    phone = models.CharField(max_length=30)
    event_type = models.CharField(max_length=20, choices=EventType.choices)
    event_date = models.DateField()
    portions = models.PositiveIntegerField()
    location = models.CharField(max_length=200)
    description = models.TextField(max_length=3000)
    budget = models.CharField(max_length=120)
    preferred_contact = models.CharField(max_length=10, choices=PreferredContact.choices)
    company_name = models.CharField(max_length=120, blank=True)
    delivery_notes = models.TextField(max_length=1000, blank=True)
    status = models.CharField(max_length=30, choices=Status.choices, default=Status.NEW)
    privacy_consent = models.BooleanField()
    privacy_consent_at = models.DateTimeField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]
        indexes = [models.Index(fields=["status", "created_at"])]

    def save(self, *args, **kwargs):
        if not self.reference:
            self.reference = f"RS-{self.id.hex.upper()}"
        if self.privacy_consent and not self.privacy_consent_at:
            self.privacy_consent_at = timezone.now()
        super().save(*args, **kwargs)

    def __str__(self):
        return self.reference
