from django.core.management.base import BaseCommand
from django.utils.text import slugify
from menu.models import Ingredient,MenuItem,MenuVariant
DATA=[
("Baazis Burger","Single patty, lettuce, cheese slice, caramelized onion, jerkins, butter toasted bun.",["Single patty","Lettuce","Cheese slice","Caramelized onion","Jerkins","Butter toasted bun"],99,149),
("Spicy Burger","Single patty, lettuce, cheese slice, caramelized onion, jerkins, spicy chutney, red paprika, butter toasted bun.",["Single patty","Lettuce","Cheese slice","Caramelized onion","Jerkins","Spicy chutney","Red paprika","Butter toasted bun"],109,159),
("Peri Peri Baazi","Single patty, lettuce, cheese slice, caramelized onion, jerkins, red paprika, peri peri sauce, butter toasted bun.",["Single patty","Lettuce","Cheese slice","Caramelized onion","Jerkins","Red paprika","Peri peri sauce","Butter toasted bun"],109,159),
("Dynamite Baazi","Single patty, lettuce, cheese slice, caramelized onion, jerkins, red paprika, dynamite sauce, butter toasted bun.",["Single patty","Lettuce","Cheese slice","Caramelized onion","Jerkins","Red paprika","Dynamite sauce","Butter toasted bun"],109,159),
("Chota Baazi Special","Single patty, fried egg, lettuce, cheese slice, caramelized onion, jerkins, red paprika, butter toasted bun.",["Single patty","Fried egg","Lettuce","Cheese slice","Caramelized onion","Jerkins","Red paprika","Butter toasted bun"],119,None),
("Big Boy Baazi","Double patty, lettuce, cheese slice, caramelized onion, jerkins, red paprika, butter toasted bun.",["Double patty","Lettuce","Cheese slice","Caramelized onion","Jerkins","Red paprika","Butter toasted bun"],159,209),
("Baazis Kacheri","Double patty, lettuce, cheese slice, caramelized onion, red paprika, jerkins, pineapple slice, butter toasted bun.",["Double patty","Lettuce","Cheese slice","Caramelized onion","Red paprika","Jerkins","Pineapple slice","Butter toasted bun"],179,239),
("Cheesy Baazi","Double patty, double cheese slice, caramelized onion, red paprika, butter toasted bun.",["Double patty","Double cheese slice","Caramelized onion","Red paprika","Butter toasted bun"],179,229),
("Special Big Boy","Double patty, fried egg, lettuce, double cheese slice, caramelized onion, red paprika, jerkins, butter toasted bun.",["Double patty","Fried egg","Lettuce","Double cheese slice","Caramelized onion","Red paprika","Jerkins","Butter toasted bun"],199,249),
("Baazis Triple Dhamaaka","Triple patty, lettuce, double cheese slice, caramelized onion, red paprika, jerkins, butter toasted bun.",["Triple patty","Lettuce","Double cheese slice","Caramelized onion","Red paprika","Jerkins","Butter toasted bun"],259,309),
("Baazis Hangover","Triple patty, mushroom, sweet corn, fried egg, lettuce, double cheese slice, caramelized onion, red paprika, jerkins, butter toasted bun.",["Triple patty","Mushroom","Sweet corn","Fried egg","Lettuce","Double cheese slice","Caramelized onion","Red paprika","Jerkins","Butter toasted bun"],289,339)]
class Command(BaseCommand):
 help="Load the Burger Baazi menu supplied by the owner."
 def handle(self,*args,**kwargs):
  for order,(name,desc,ingredients,chicken,beef) in enumerate(DATA,1):
   item,_=MenuItem.objects.update_or_create(slug=slugify(name),defaults={"name":name,"description":desc,"tag":"BURGER","display_order":order,"is_available":True})
   item.ingredients.set([Ingredient.objects.get_or_create(name=x)[0] for x in ingredients])
   MenuVariant.objects.update_or_create(item=item,patty_type="Chicken",defaults={"price":chicken})
   if beef is None: MenuVariant.objects.filter(item=item,patty_type="Beef").delete()
   else: MenuVariant.objects.update_or_create(item=item,patty_type="Beef",defaults={"price":beef})
  self.stdout.write(self.style.SUCCESS("Loaded 11 Burger Baazi items."))
