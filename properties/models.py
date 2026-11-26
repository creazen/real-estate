from django.db import models


class Property(models.Model):
    PROPERTY_TYPES = [
        ("apartment", "Apartment"),
        ("villa", "Villa"),
        ("land", "Land"),
        ("commercial", "Commercial"),
        ("other", "Other"),
    ]

    STATUS_CHOICES = [
        ("available", "Available"),
        ("sold", "Sold"),
        ("hidden", "Hidden"),
    ]

    property_type = models.CharField(
        max_length=50,
        choices=PROPERTY_TYPES,
    )

    governorate = models.ForeignKey(
        "Governorate",null=True,blank=True,
        on_delete=models.PROTECT,
        related_name="properties",
    )

    location = models.CharField(
        max_length=255,null=True,blank=True
    )

    area = models.DecimalField(
        max_digits=12,
        decimal_places=2,
    )

    description = models.TextField()

    asking_price = models.DecimalField(
        max_digits=15,
        decimal_places=2,
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="available",
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    updated_at = models.DateTimeField(
        auto_now=True,
    )

    def str(self):
        return f"{self.get_property_type_display()} - {self.area}"


class PropertyImage(models.Model):
    property = models.ForeignKey(
        Property,
        on_delete=models.CASCADE,
        related_name="images",
    )

    image = models.ImageField(
        upload_to="properties/",
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    def str(self):
        return f"Image for Property #{self.property_id}"


class Governorate(models.Model):
    name = models.CharField(
        max_length=100,
        unique=True,
    )

    is_active = models.BooleanField(
        default=True,
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    updated_at = models.DateTimeField(
        auto_now=True,
    )

    def __str__(self):
        return self.name