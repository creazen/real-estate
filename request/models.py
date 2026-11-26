from django.conf import settings
from django.db import models

from properties.models import Property,Governorate


class BaseRequest(models.Model):
    STATUS_CHOICES = (
        ("new", "New"),
        ("contacted", "Contacted"),
        ("closed", "Closed"),
    )

    client_name = models.CharField(max_length=255)
    client_age = models.PositiveIntegerField()
    phone = models.CharField(max_length=30)
    current_area = models.CharField(max_length=255)
    email = models.EmailField(null=True,blank=True)
    governorate = models.ForeignKey(
    Governorate,
    on_delete=models.PROTECT,
    null=True,
    blank=True,
    related_name="%(app_label)s_%(class)s_requests",)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="new",
    )

    assigned_to = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="assigned_requests",
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class PropertySaleRequest(BaseRequest):
    assigned_to = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="assigned_sale_requests",
    )

    property = models.ForeignKey(
        Property,
        on_delete=models.CASCADE,
        related_name="sale_request",
    )

    def __str__(self):
        return f"Sale Request #{self.pk} - {self.client_name}"


class PropertySearchRequest(BaseRequest):
    assigned_to = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="assigned_search_requests",
    )

    PROPERTY_TYPES = (
        ("apartment", "Apartment"),
        ("villa", "Villa"),
        ("land", "Land"),
        ("commercial", "Commercial"),
        ("other", "Other"),
    )

    property_type = models.CharField(
        max_length=50,
        choices=PROPERTY_TYPES,
    )

    desired_area = models.CharField(max_length=255)

    budget = models.DecimalField(
        max_digits=15,
        decimal_places=2,
    )

    required_specs = models.TextField(blank=True)
    notes = models.TextField(blank=True)

    def __str__(self):
        return f"Search Request #{self.pk} - {self.client_name}"