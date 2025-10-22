from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.decorators import action
from django.conf import settings
import requests

from .models import Movie
from .serializers import MovieSerializer

# Sample videos to assign to fetched movies
sample_videos = [
    "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
]


class MovieViewSet(viewsets.ViewSet):
    """
    A ViewSet for listing, retrieving, and fetching movies.
    """

    # THIS IS THE FIX: The 'list' method was missing
    def list(self, request):
        queryset = Movie.objects.all()
        # We sort by 'popularity' in descending order to get the most popular first
        queryset = queryset.order_by('-popularity') 
        serializer = MovieSerializer(queryset, many=True)
        
        return Response({
            "success": True,
            "count": queryset.count(),
            "movies": serializer.data
        })

    @action(detail=False, methods=['post'], url_path='fetch_from_tmdb')
    def fetch_from_tmdb(self, request):
        url = f"{settings.TMDB_BASE_URL}/movie/popular"
        params = {
            'api_key': settings.TMDB_API_KEY,
            'language': 'en-US',
            'page': 1
        }
        
        try:
            response = requests.get(url, params=params, timeout=10)
            response.raise_for_status() # Raise an error for bad responses (4xx or 5xx)
        except requests.RequestException as e:
            return Response({"success": False, "message": f"Failed to fetch from TMDB: {str(e)}"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

        data = response.json()
        movies_data = data.get('results', [])
        
        created_count = 0
        updated_count = 0
        
        # Fetch only the top 9 movies
        for i, movie_data in enumerate(movies_data[:9]):
            movie, created = Movie.objects.update_or_create(
                tmdb_id=movie_data['id'],
                defaults={
                    'title': movie_data['title'],
                    'overview': movie_data.get('overview', ''),
                    'poster_path': movie_data.get('poster_path', ''),
                    'backdrop_path': movie_data.get('backdrop_path', ''),
                    'release_date': movie_data.get('release_date'),
                    'vote_average': movie_data.get('vote_average', 0),
                    'popularity': movie_data.get('popularity', 0),
    
                    # Assign a sample video URL
                    'preview_url': sample_videos[i % len(sample_videos)],
                    'stream_url': sample_videos[i % len(sample_videos)],
                    'status': 'available'
                }
            )
            
            if created:
                created_count += 1
            else:
                updated_count += 1
                
        total_movies = Movie.objects.count()
        
        return Response({
            "success": True,
            "message": "Fetched movies from TMDB",
            "created": created_count,
            "updated": updated_count,
            "total": total_movies
        }, status=status.HTTP_200_OK)


    # Placeholder actions for 'play' and 'stop'
    @action(detail=True, methods=['post'])
    def play(self, request, pk=None):
        try:
            movie = Movie.objects.get(pk=pk)
            movie.status = 'playing'
            movie.save()
            return Response({"status": "playing", "movie": movie.title})
        except Movie.DoesNotExist:
            return Response({"error": "Movie not found"}, status=status.HTTP_404_NOT_FOUND)

    @action(detail=True, methods=['post'])
    def stop(self, request, pk=None):
        try:
            movie = Movie.objects.get(pk=pk)
            movie.status = 'available'
            movie.save()
            return Response({"status": "stopped", "movie": movie.title})
        except Movie.DoesNotExist:
            return Response({"error": "Movie not found"}, status=status.HTTP_404_NOT_FOUND)