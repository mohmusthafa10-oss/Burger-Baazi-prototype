from django.contrib.auth.models import Group,Permission
from django.core.management.base import BaseCommand
class Command(BaseCommand):
 help="Create the restricted Burger Baazi Menu Managers role."
 def handle(self,*args,**kwargs):
  group,_=Group.objects.get_or_create(name="Menu Managers")
  allowed={"menuitem":["view_menuitem","add_menuitem","change_menuitem"],"menuvariant":["view_menuvariant","add_menuvariant","change_menuvariant"],"ingredient":["view_ingredient","add_ingredient","change_ingredient"]}
  for model,codes in allowed.items():
   for code in codes:
    permission=Permission.objects.filter(codename=code,content_type__app_label="menu").first()
    if permission: group.permissions.add(permission)
  self.stdout.write(self.style.SUCCESS("Menu Managers role ready. Assign this group to menu editor accounts. It has no delete permissions."))
