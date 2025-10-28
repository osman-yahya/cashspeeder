from rest_framework import serializers
from .models import Country, Market, Stock


class StockSerializer(serializers.ModelSerializer):
    class Meta:
        model = Stock
        fields = ["id", "name"]


class MarketSerializer(serializers.ModelSerializer):
    stocks = StockSerializer(many=True, read_only=True)

    class Meta:
        model = Market
        fields = ["id", "name", "stocks"]


class CountrySerializer(serializers.ModelSerializer):
    markets = MarketSerializer(many=True, read_only=True)

    class Meta:
        model = Country
        fields = ["id", "name", "markets"]
