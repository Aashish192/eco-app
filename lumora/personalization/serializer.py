# serializers.py

from rest_framework import serializers
from .models import UserScoreQuiz,ImageSubmission,UserScoreCarbonFootPrint

class QuizQuestionSerializer(serializers.Serializer):
    question = serializers.CharField()
    options = serializers.ListField(child=serializers.CharField())
    correct_answer = serializers.CharField(write_only=True)  # Hidden from frontend

class UserAnswerSerializer(serializers.Serializer):
    quiz_id = serializers.UUIDField()
    user_email = serializers.EmailField()
    answers = serializers.DictField(child=serializers.CharField())

class UserScoreQuizSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserScoreQuiz
        fields = ['user_email', 'score', 'last_updated']

class ImageSubmissionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ImageSubmission
        fields = ['user_email', 'image', 'points_awarded', 'description', 'created_at']
        read_only_fields = ['points_awarded', 'created_at']  # Make these fields read-only

class UserScoreCarbonFootPrintSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserScoreCarbonFootPrint
        fields = ['user_email', 'score', 'last_updated']