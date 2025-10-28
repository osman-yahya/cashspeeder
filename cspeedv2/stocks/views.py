from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Country
from .serializers import CountrySerializer
from rest_framework.permissions import IsAuthenticated

class CountryHierarchyAPIView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        countries = Country.objects.prefetch_related(
            "markets__stocks"
        ).all()  # optimized query
        serializer = CountrySerializer(countries, many=True)
        return Response(serializer.data)
