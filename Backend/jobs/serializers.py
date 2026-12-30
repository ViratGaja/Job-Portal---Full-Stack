from rest_framework import serializers
from .models import Job,ContactMessage

class JobSerializer(serializers.ModelSerializer):
    class Meta:
        model=Job
        fields = [
            "id",
            "title",
            "company",
            "location",
            "experience",
            "salary",
            "description",
            "created_at",
        ]


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ["id", "name", "email", "subject", "message", "created_at"]
        read_only_fields = ["id", "created_at"]