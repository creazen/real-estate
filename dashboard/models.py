from django.db import models


class WebsiteServiceSettings(models.Model):
    buying_enabled = models.BooleanField(default=True)
    selling_enabled = models.BooleanField(default=False)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return "Website Service Settings"