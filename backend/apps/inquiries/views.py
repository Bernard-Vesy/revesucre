from rest_framework.generics import CreateAPIView
from rest_framework.permissions import AllowAny
from rest_framework.throttling import AnonRateThrottle

from .serializers import InquirySerializer


class InquiryCreateView(CreateAPIView):
    serializer_class = InquirySerializer
    permission_classes = [AllowAny]
    throttle_classes = [AnonRateThrottle]
