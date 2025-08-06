from django.db import models

# Create your models here.
class UserScoreQuiz(models.Model):
    user_email = models.CharField(max_length=255, unique=True)
    score = models.IntegerField(default=0)
    last_updated = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"User: {self.user_email}, Score: {self.score}"
    
class UserScoreCarbonFootPrint(models.Model):
    user_email = models.CharField(max_length=255, unique=True)
    score = models.IntegerField(default=0)
    last_updated = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"User: {self.user_email}, Score: {self.score}"
    
class QuizQuestion(models.Model):
    question = models.CharField(max_length=255)
    options = models.JSONField()  
    correct_answer = models.CharField(max_length=255) 

    def __str__(self):
        return self.question
    
class ImageSubmission(models.Model):
    user_email = models.CharField(max_length=255)
    image = models.ImageField(upload_to='uploads/')
    points_awarded = models.FloatField(null=True, blank=True)
    description = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    image_hash = models.CharField(max_length=64, unique=True, null=True, blank=True)
    def __str__(self):
        return f"{self.user_email} - {self.points_awarded} pts"