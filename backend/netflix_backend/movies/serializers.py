from rest_framework import serializers
from .models import Movie
from django.conf import settings

class MovieSerializer(serializers.ModelSerializer):
    poster_url = serializers.SerializerMethodField()
    backdrop_url = serializers.SerializerMethodField()

    class Meta:
        model = Movie
        fields = [
            'id', 'tmdb_id', 'title', 'overview', 'vote_average',
            'poster_url', 'backdrop_url', 'preview_url', 'stream_url', 'status'
        ]

    def get_poster_url(self, obj):
        if obj.poster_path:
            # Use w500 for posters
            return f"https://image.tmdb.org/t/p/w500{obj.poster_path}"
        return None

    def get_backdrop_url(self, obj):
        if obj.backdrop_path:
            # Use original size for backdrops
            return f"https://image.tmdb.org/t/p/original{obj.backdrop_path}"
        return None