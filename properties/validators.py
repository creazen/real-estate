from django.core.exceptions import ValidationError


ALLOWED_IMAGE_TYPES = {
    "image/jpeg",
    "image/png",
    "image/webp",
}

MAX_IMAGE_SIZE = 5 * 1024 * 1024  # 5 MB


def validate_property_image(image):
    if image.content_type not in ALLOWED_IMAGE_TYPES:
        raise ValidationError(
            "Only JPEG, PNG, and WebP images are allowed."
        )

    if image.size > MAX_IMAGE_SIZE:
        raise ValidationError(
            "Image size must not exceed 5 MB."
        )