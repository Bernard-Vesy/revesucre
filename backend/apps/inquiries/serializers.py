from django.utils import timezone
from rest_framework import serializers

from .models import Inquiry


class InquirySerializer(serializers.ModelSerializer):
    website = serializers.CharField(write_only=True, required=False, allow_blank=True, max_length=200)
    phone = serializers.CharField(min_length=7, max_length=30)
    portions = serializers.IntegerField(min_value=1, max_value=10000)
    location = serializers.CharField(min_length=2, max_length=200)
    description = serializers.CharField(min_length=20, max_length=3000)
    budget = serializers.CharField(min_length=1, max_length=120)

    class Meta:
        model = Inquiry
        fields = [
            "reference",
            "first_name",
            "last_name",
            "email",
            "phone",
            "event_type",
            "event_date",
            "portions",
            "location",
            "description",
            "budget",
            "preferred_contact",
            "company_name",
            "delivery_notes",
            "privacy_consent",
            "website",
            "created_at",
        ]
        read_only_fields = ["reference", "created_at"]

    def validate_event_date(self, value):
        if value < timezone.localdate():
            raise serializers.ValidationError("La date de l’événement ne peut pas être passée.")
        return value

    def validate_privacy_consent(self, value):
        if not value:
            raise serializers.ValidationError("Votre accord est nécessaire pour envoyer votre demande.")
        return value

    def validate_website(self, value):
        if value:
            raise serializers.ValidationError("La demande n’a pas pu être traitée.")
        return value

    def create(self, validated_data):
        validated_data.pop("website", None)
        validated_data["privacy_consent_at"] = timezone.now()
        return super().create(validated_data)
