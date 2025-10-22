from django.db import models

# Create your models here.

class Movie(models.Model):
    STATUS_CHOICES = [
        ('available', 'Available'),
        ('playing', 'Playing'),
        ('unavailable', 'Unavailable'),
    ]
    #TMBD Data
    tmdb_id = models.IntegerField(unique=True)
    title = models.CharField(max_length=255)
    overview = models.TextField(blank=True)
    poster_path = models.CharField(max_length=255, blank=True)
    backdrop_path = models.CharField(max_length=255, blank=True)
    logo_path = models.CharField(max_length=255, blank=True, null=True)

    # Video URLs
    preview_url = models.URLField(max_length=500, blank=True)
    stream_url = models.URLField(max_length=500, blank=True)

    # Metadata
    release_date = models.DateField(null=True, blank=True)
    vote_average = models.FloatField(default=0.0)
    popularity = models.FloatField(default=0.0)

    # Status and tracking
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='available')
    last_played = models.DateTimeField(null=True, blank=True)
    play_count = models.IntegerField(default=0)

    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-popularity', '-vote_average']
        verbose_name = 'Movie'
        verbose_name_plural = 'Movies'

    def __str__(self):
        return self.title
    
    def mark_as_playing(self):
        """Mark movie as currently playing"""
        self.status = 'playing'
        self.last_played = timezone.now()
        self.play_count += 1
        self.save()

    def mark_as_available(self):
        """Mark movie as available (stopped playing)"""
        self.status = 'available'
        self.save()    


    @property
    def poster_url(self):
        """Get full poster URL"""
        if self.poster_path:
            return f"https://image.tmdb.org/t/p/w500{self.poster_path}"
        return ""
    
    @property
    def backdrop_url(self):
        """Get full backdrop URL"""
        if self.backdrop_path:
            return f"https://image.tmdb.org/t/p/original{self.backdrop_path}"
        return ""    