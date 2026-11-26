from rest_framework import serializers

from .models import LandingPageSettings


class LandingPageSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = LandingPageSettings
        fields = (
            "id",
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
            "facebook_url",
            "instagram_url",
            "telegram_url",
            "footer_info",
            "logo",
            "primary_color",
            "secondary_color",
            "updated_at",
        )