from django.urls import path

from . import views

app_name = "movies"

urlpatterns = [
    path("movies/featured/", views.FeaturedMoviesView.as_view(), name="featured"),
    path("movies/trending/", views.TrendingMoviesView.as_view(), name="trending"),
    path("movies/popular/", views.PopularMoviesView.as_view(), name="popular"),
    path("movies/upcoming/", views.UpcomingMoviesView.as_view(), name="upcoming"),
    path("movies/discover/", views.DiscoverMoviesView.as_view(), name="discover"),
    path("genres/", views.GenreListView.as_view(), name="genres"),
]
