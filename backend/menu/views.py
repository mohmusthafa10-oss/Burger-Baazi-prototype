from rest_framework import generics
from rest_framework.permissions import AllowAny, DjangoModelPermissions
from .models import Ingredient, MenuItem
from .serializers import IngredientSerializer, MenuItemSerializer

class PublicMenuList(generics.ListAPIView):
    serializer_class = MenuItemSerializer
    permission_classes = [AllowAny]
    queryset = MenuItem.objects.filter(is_available=True).prefetch_related("ingredients", "variants")

class PublicMenuDetail(generics.RetrieveAPIView):
    serializer_class = MenuItemSerializer
    permission_classes = [AllowAny]
    queryset = MenuItem.objects.filter(is_available=True).prefetch_related("ingredients", "variants")
    lookup_field = "slug"

class AdminIngredientList(generics.ListCreateAPIView):
    serializer_class = IngredientSerializer
    permission_classes = [DjangoModelPermissions]
    queryset = Ingredient.objects.all()

class AdminIngredientDetail(generics.RetrieveUpdateAPIView):
    serializer_class = IngredientSerializer
    permission_classes = [DjangoModelPermissions]
    queryset = Ingredient.objects.all()
