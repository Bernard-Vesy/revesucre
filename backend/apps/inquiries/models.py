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

    id = models.UUIDField("identifiant", primary_key=True, default=uuid.uuid4, editable=False)
    reference = models.CharField("référence", max_length=35, unique=True, editable=False)
    first_name = models.CharField("prénom", max_length=80)
    last_name = models.CharField("nom", max_length=80)
    email = models.EmailField("adresse e-mail")
    phone = models.CharField("téléphone", max_length=30)
    event_type = models.CharField("type d’événement", max_length=20, choices=EventType.choices)
    event_date = models.DateField("date de l’événement")
    portions = models.PositiveIntegerField("nombre de portions")
    location = models.CharField("lieu de l’événement", max_length=200)
    description = models.TextField("description du projet", max_length=3000)
    budget = models.CharField("budget envisagé", max_length=120)
    preferred_contact = models.CharField("mode de contact préféré", max_length=10, choices=PreferredContact.choices)
    company_name = models.CharField("entreprise", max_length=120, blank=True)
    delivery_notes = models.TextField("livraison ou installation", max_length=1000, blank=True)
    status = models.CharField("statut", max_length=30, choices=Status.choices, default=Status.NEW)
    privacy_consent = models.BooleanField("accord de confidentialité")
    privacy_consent_at = models.DateTimeField("date de l’accord")
    created_at = models.DateTimeField("date de création", auto_now_add=True)
    updated_at = models.DateTimeField("date de modification", auto_now=True)

    class Meta:
        verbose_name = "demande de projet"
        verbose_name_plural = "demandes de projet"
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
