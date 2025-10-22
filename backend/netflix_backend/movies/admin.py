from django.contrib import admin
from .models import Movie
# Register your models here.


@admin.register(Movie)
class MovieAdmin(admin.ModelAdmin):
    list_display = ['title', 'tmdb_id', 'status', 'vote_average', 'play_count', 'last_played']
    list_filter = ['status', 'release_date']
    search_fields = ['title', 'overview']
    readonly_fields = ['created_at', 'updated_at', 'play_count', 'last_played']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('tmdb_id', 'title', 'overview', 'release_date')
        }),
        ('Media', {
            'fields': ('poster_path', 'backdrop_path', 'logo_path', 'preview_url', 'stream_url')
        }),
        ('Metadata', {
            'fields': ('vote_average', 'popularity', 'status')
        }),
        ('Tracking', {
            'fields': ('play_count', 'last_played', 'created_at', 'updated_at')
        }),
    )