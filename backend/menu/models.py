from django.db import models
class Ingredient(models.Model):
 name=models.CharField(max_length=100,unique=True)
 description=models.CharField(max_length=240,blank=True)
 class Meta: ordering=["name"]
 def __str__(self): return self.name
class MenuItem(models.Model):
 name=models.CharField(max_length=140,unique=True)
 slug=models.SlugField(max_length=160,unique=True)
 description=models.TextField()
 ingredients=models.ManyToManyField(Ingredient,related_name="menu_items",blank=True)
 image=models.ImageField(upload_to="menu/",blank=True,null=True)
 tag=models.CharField(max_length=50,blank=True)
 is_available=models.BooleanField(default=True)
 display_order=models.PositiveSmallIntegerField(default=0)
 created_at=models.DateTimeField(auto_now_add=True)
 updated_at=models.DateTimeField(auto_now=True)
 class Meta:
  ordering=["display_order","name"]
  permissions=[("manage_menu_content","Can manage Burger Baazi menu content")]
 def __str__(self): return self.name
class MenuVariant(models.Model):
 CHOICES=[("Chicken","Chicken"),("Beef","Beef")]
 item=models.ForeignKey(MenuItem,related_name="variants",on_delete=models.CASCADE)
 patty_type=models.CharField(max_length=20,choices=CHOICES)
 price=models.DecimalField(max_digits=7,decimal_places=2)
 class Meta:
  ordering=["price"]
  constraints=[models.UniqueConstraint(fields=["item","patty_type"],name="unique_menu_item_patty")]
 def __str__(self): return f"{self.item.name} - {self.patty_type}"
