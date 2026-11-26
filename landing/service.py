from django.db import transaction

from .models import LandingPageSettings


class LandingService:

    @staticmethod
    @transaction.atomic
    def get_settings():
        settings, _ = LandingPageSettings.objects.get_or_create(
            pk=1,
        )
        return settings

    @staticmethod
    @transaction.atomic
    def update_settings(settings, **data):
        allowed_fields = {
            "hero_title",
            "hero_description",
            "hero_cta_text",
            "hero_background",
            "about_title",
            "about_description",
            "about_image",
            "application_title",
            "sell_button_text",
            "search_button_text",
            "footer_contact",
            "whatsapp_number",
            "footer_info",
            "logo",
            "primary_color",
            "secondary_color",
        }

        for field, value in data.items():
            if field in allowed_fields:
                setattr(settings, field, value)

        settings.save()

        return settings