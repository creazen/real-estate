from django.core.exceptions import ValidationError
from django.db import transaction

from .models import Property, PropertyImage
from .validators import validate_property_image


class PropertyService:

    @staticmethod
    @transaction.atomic
    def create_property(
        property_type,
        governorate,
        location,
        area,
        description,
        asking_price,
        status="available",
    ):
        return Property.objects.create(
            property_type=property_type,
            governorate=governorate,
            location=location,
            area=area,
            description=description,
            asking_price=asking_price,
            status=status,
        )

    @staticmethod
    def update_property(
        property,
        property_type=None,
        governorate=None,
        location=None,
        area=None,
        description=None,
        asking_price=None,
        status=None,
    ):
        if property_type is not None:
            property.property_type = property_type

        if governorate is not None:
            property.governorate = governorate

        if location is not None:
            property.location = location

        if area is not None:
            property.area = area

        if description is not None:
            property.description = description

        if asking_price is not None:
            property.asking_price = asking_price

        if status is not None:
            property.status = status

        property.save()

        return property

    @staticmethod
    @transaction.atomic
    def add_image(property, image):
        validate_property_image(image)

        if property.images.count() >= 10:
            raise ValidationError(
                "A property cannot have more than 10 images."
            )

        return PropertyImage.objects.create(
            property=property,
            image=image,
        )

    @staticmethod
    def delete_image(image):
        image.delete()

    @staticmethod
    def delete_property(property):
        property.delete()