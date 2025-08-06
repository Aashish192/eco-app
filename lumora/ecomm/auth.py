from rest_framework.response import Response
from rest_framework import status
from functools import wraps
from .supabase import verify_supabase_token

def supabase_authenticated(view_func):
    @wraps(view_func)
    def _wrapped_view(request, *args, **kwargs):
        auth_header = request.headers.get("Authorization")
        if not auth_header or not auth_header.startswith("Bearer "):
            return Response({"detail": "Missing or invalid token."}, status=status.HTTP_401_UNAUTHORIZED)
        
        token = auth_header.split(" ")[1]
        user_data = verify_supabase_token(token)
        if not user_data:
            return Response({"detail": "Invalid Supabase token."}, status=status.HTTP_401_UNAUTHORIZED)
        
        request.user_data = user_data
        return view_func(request, *args, **kwargs)
    return _wrapped_view