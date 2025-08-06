from django.urls import path
from .views import QuizQuestionsView, SubmitQuizView, QuizRankAPIView,AnalyzeCarbonImage,UserCarbonScoreAPIView,CarbonFootprintLeaderboardView

urlpatterns = [
    path('api/quiz/', QuizQuestionsView.as_view(), name='quiz-questions'),
    path('api/submit-quiz/', SubmitQuizView.as_view(), name='submit-quiz'),
    path('api/quiz-rank/', QuizRankAPIView.as_view(), name='quiz-rank'),
    path('api/analyze-image/', AnalyzeCarbonImage.as_view(), name='analyze-image'),
    path('api/user-carbon-score/', UserCarbonScoreAPIView.as_view(), name='user-carbon-score'),
    path('api/carbon-footprint-leaderboard/', CarbonFootprintLeaderboardView.as_view(), name='carbon-footprint-leaderboard'),
    path('api/user-quiz-leaderboard/', CarbonFootprintLeaderboardView.as_view(), name='carbon-footprint-leaderboard'),

]
