import uuid

from django.db import migrations, models
import django.utils.timezone


class Migration(migrations.Migration):
    initial = True

    dependencies = []

    operations = [
        migrations.CreateModel(
            name="Inquiry",
            fields=[
                ("id", models.UUIDField(default=uuid.uuid4, editable=False, primary_key=True, serialize=False)),
                ("reference", models.CharField(editable=False, max_length=35, unique=True)),
                ("first_name", models.CharField(max_length=80)),
                ("last_name", models.CharField(max_length=80)),
                ("email", models.EmailField(max_length=254)),
                ("phone", models.CharField(max_length=30)),
                ("event_type", models.CharField(choices=[("wedding", "Mariage"), ("corporate", "Événement d’entreprise"), ("birthday", "Anniversaire"), ("family", "Fête de famille"), ("other", "Autre occasion")], max_length=20)),
                ("event_date", models.DateField()),
                ("portions", models.PositiveIntegerField()),
                ("location", models.CharField(max_length=200)),
                ("description", models.TextField(max_length=3000)),
                ("budget", models.CharField(max_length=120)),
                ("preferred_contact", models.CharField(choices=[("email", "E-mail"), ("phone", "Téléphone")], max_length=10)),
                ("company_name", models.CharField(blank=True, max_length=120)),
                ("delivery_notes", models.TextField(blank=True, max_length=1000)),
                ("status", models.CharField(choices=[("new", "Nouveau"), ("under_review", "À examiner"), ("awaiting_information", "En attente d’informations"), ("meeting_planned", "Rendez-vous prévu"), ("accepted_for_quotation", "Accepté pour devis"), ("declined", "Refusé"), ("converted", "Converti en devis")], default="new", max_length=30)),
                ("privacy_consent", models.BooleanField()),
                ("privacy_consent_at", models.DateTimeField()),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
            ],
            options={"ordering": ["-created_at"]},
        ),
        migrations.AddIndex(
            model_name="inquiry",
            index=models.Index(fields=["status", "created_at"], name="inquiries_i_status_38a868_idx"),
        ),
    ]
