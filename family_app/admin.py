from django.contrib import admin
from .models import House, Child


class HouseAdmin(admin.ModelAdmin):
    list_display = ('house_number', 'village', 'father_name', 'father_age', 'mother_name', 'mother_age', 'phone_number')
admin.site.register(House,HouseAdmin)


class ChildAdmin(admin.ModelAdmin):
    list_display = ('name', 'age', 'house')
admin.site.register(Child,ChildAdmin)