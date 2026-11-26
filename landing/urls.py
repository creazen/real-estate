from django.urls import path

from .views import LandingSettingsView


urlpatterns = [
    path(
        "settings/",
        LandingSettingsView.as_view(),
        name="landing-settings",
    ),
]