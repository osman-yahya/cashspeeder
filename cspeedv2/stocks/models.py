from django.db import models
import datetime
from django.utils.timezone import now
class Country(models.Model):
    name = models.CharField(max_length=50, unique=True)

    def __str__(self):
        return self.name


class Market(models.Model):
    name = models.CharField(max_length=50, unique=True)
    country = models.ForeignKey(Country, on_delete=models.CASCADE, related_name="markets")

    def __str__(self):
        return self.name


class Stock(models.Model):
    name = models.CharField(max_length=50, unique=True)
    market = models.ForeignKey(Market, on_delete=models.CASCADE, related_name="stocks")
    api_url = models.CharField(max_length=350, null=True, blank=True)
    
    def __str__(self):
        return self.name


