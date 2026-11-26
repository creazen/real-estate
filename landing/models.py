from django.db import models

from .validators import validate_landing_image


class LandingPageSettings(models.Model):
    hero_title = models.CharField(max_length=255, blank=True)
    hero_description = models.TextField(blank=True)
    hero_cta_text = models.CharField(max_length=100, blank=True)

    hero_background = models.ImageField(
        upload_to="landing/hero/",
        blank=True,
        null=True,
        validators=[validate_landing_image],
    )

    about_title = models.CharField(max_length=255, blank=True)
    about_description = models.TextField(blank=True)

    about_image = models.ImageField(
        upload_to="landing/about/",
        blank=True,
        null=True,
        validators=[validate_landing_image],
    )

    application_title = models.CharField(max_length=255, blank=True)
    sell_button_text = models.CharField(max_length=100, blank=True)
    search_button_text = models.CharField(max_length=100, blank=True)

    footer_contact = models.CharField(max_length=255, blank=True)
    whatsapp_number = models.CharField(max_length=30, blank=True)
    facebook_url = models.URLField(blank=True)
    instagram_url = models.URLField(blank=True)
    telegram_url = models.URLField(blank=True)
    footer_info = models.TextField(blank=True)

    logo = models.ImageField(
        upload_to="landing/logo/",
        blank=True,
        null=True,
        validators=[validate_landing_image],
    )

    primary_color = models.CharField(max_length=20, blank=True)
    secondary_color = models.CharField(max_length=20, blank=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return "Landing Page Settings"