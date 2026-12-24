from django.contrib import admin

from .models import Inquiry


@admin.register(Inquiry)
class InquiryAdmin(admin.ModelAdmin):
    list_display = ("reference", "last_name", "first_name", "event_type", "event_date", "status", "created_at")
    list_filter = ("status", "event_type", "created_at")
    search_fields = ("reference", "first_name", "last_name", "email", "company_name")
    readonly_fields = ("id", "reference", "privacy_consent_at", "created_at", "updated_at")
    ordering = ("-created_at",)
