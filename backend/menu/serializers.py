from rest_framework import serializers
from .models import Ingredient,MenuItem,MenuVariant
class IngredientSerializer(serializers.ModelSerializer):
 class Meta:
  model=Ingredient
  fields=["id","name","description"]
class MenuVariantSerializer(serializers.ModelSerializer):
 class Meta:
  model=MenuVariant
  fields=["id","patty_type","price"]
class MenuItemSerializer(serializers.ModelSerializer):
 ingredients=IngredientSerializer(many=True,read_only=True)
 variants=MenuVariantSerializer(many=True,read_only=True)
 image_url=serializers.SerializerMethodField()
 class Meta:
  model=MenuItem
  fields=["id","name","slug","description","ingredients","variants","image_url","tag","is_available","display_order"]
 def get_image_url(self,obj):
  request=self.context.get("request")
  return request.build_absolute_uri(obj.image.url) if request and obj.image else (obj.image.url if obj.image else None)
