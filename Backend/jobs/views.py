from rest_framework import generics
from rest_framework.permissions import AllowAny, IsAdminUser
from .models import Job, ContactMessage
from .serializers import JobSerializer, ContactMessageSerializer
from .permissions import IsAdminOrReadOnly


# job get all job list from postgresql
class JobListCreateView(generics.ListCreateAPIView):
    queryset = Job.objects.all().order_by("-created_at")
    serializer_class = JobSerializer
    permission_classes = [IsAdminOrReadOnly]


# handle the single job action like read, update, delete
class JobDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Job.objects.all()
    serializer_class = JobSerializer
    permission_classes = [IsAdminOrReadOnly]


# anyone can submit a contact message (POST); only admin can list/view all (GET)
class ContactMessageListCreateView(generics.ListCreateAPIView):
    queryset = ContactMessage.objects.all().order_by("-created_at")
    serializer_class = ContactMessageSerializer

    def get_permissions(self):
        if self.request.method == "POST":
            return [AllowAny()]
        return [IsAdminUser()]


# only admin can delete a contact message
class ContactMessageDeleteView(generics.DestroyAPIView):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    permission_classes = [IsAdminUser]