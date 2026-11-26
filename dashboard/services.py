from .models import WebsiteServiceSettings


class WebsiteService:

    @staticmethod
    def get_settings():
        settings, _ = WebsiteServiceSettings.objects.get_or_create(
            pk=1
        )
        return settings

    @staticmethod
    def update_settings(*, buying_enabled, selling_enabled):
        settings = WebsiteService.get_settings()

        settings.buying_enabled = buying_enabled
        settings.selling_enabled = selling_enabled
        settings.save(
            update_fields=[
                "buying_enabled",
                "selling_enabled",
                "updated_at",
            ]
        )

        return settings