from django.contrib import admin

from .models import LandingPageSettings


@admin.register(LandingPageSettings)
class LandingPageSettingsAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "hero_title",
        "updated_at",
    )