from rest_framework import viewsets, status, permissions
from rest_framework.response import Response
from rest_framework.decorators import api_view, action
from django.contrib.auth.hashers import make_password, check_password
from .models import EcoChallenge, User, CarbonEmotionMap, FoodCarbonTracker, HomeApplianceEfficiencyScore
from .serializers import EcoChallengeSerializer, UserSerializer, CarbonEmotionMapSerializer,FoodCarbonTrackerSerializer, HomeApplianceEfficiencySerializer


# -------------------- User Registration --------------------
@api_view(['POST'])
def register_user(request):
    data = request.data
    username = data.get('username')
    password = data.get('password')

    if User.objects.filter(username=username).exists():
        return Response({'message': 'Username already exists'}, status=status.HTTP_400_BAD_REQUEST)

    user = User.objects.create(
        username=username,
        password=make_password(password),
        is_approved=False  # Await admin approval
    )
    return Response({'message': 'Registration successful! Await admin approval.'}, status=status.HTTP_201_CREATED)


# -------------------- User Login --------------------
@api_view(['POST'])
def login_user(request):
    data = request.data
    username = data.get('username')
    password = data.get('password')

    if username == "admin" and password == "admin":
        return Response({'role': 'admin', 'message': 'Admin login successful'}, status=200)

    try:
        user = User.objects.get(username=username)
    except User.DoesNotExist:
        return Response({'message': 'Invalid username'}, status=400)

    if not user.is_approved:
        return Response({'message': 'Account pending admin approval'}, status=403)

    if check_password(password, user.password):
        return Response({
            'role': 'user',
            'user_id': user.id,  # ✅ Send user ID to frontend
            'message': 'Login successful'
        }, status=200)

    return Response({'message': 'Invalid password'}, status=400)

# -------------------- Admin User Management --------------------
@api_view(['GET'])
def list_pending_users(request):
    """List users waiting for admin approval"""
    pending_users = User.objects.filter(is_approved=False)
    serializer = UserSerializer(pending_users, many=True)
    return Response(serializer.data)


@api_view(['GET'])
def list_all_users(request):
    """List all users (approved and pending)"""
    users = User.objects.all()
    serializer = UserSerializer(users, many=True)
    return Response(serializer.data)

@api_view(['POST'])
def approve_user(request, user_id):
    """Approve a pending user"""
    try:
        user = User.objects.get(id=user_id)
        user.is_approved = True
        user.save()
        return Response({'message': 'User approved successfully'}, status=status.HTTP_200_OK)
    except User.DoesNotExist:
        return Response({'message': 'User not found'}, status=status.HTTP_404_NOT_FOUND)

@api_view(['PUT'])
def update_user(request, user_id):
    """Update username or approval status"""
    try:
        user = User.objects.get(id=user_id)
        user.username = request.data.get('username', user.username)
        user.is_approved = request.data.get('is_approved', user.is_approved)
        user.save()
        return Response({'message': 'User updated successfully'}, status=status.HTTP_200_OK)
    except User.DoesNotExist:
        return Response({'message': 'User not found'}, status=status.HTTP_404_NOT_FOUND)


@api_view(['DELETE'])
def delete_user(request, user_id):
    """Delete a user"""
    try:
        user = User.objects.get(id=user_id)
        user.delete()
        return Response({'message': 'User deleted successfully'}, status=status.HTTP_200_OK)
    except User.DoesNotExist:
        return Response({'message': 'User not found'}, status=status.HTTP_404_NOT_FOUND)
@api_view(['DELETE'])
def reject_user(request, user_id):
    """Reject and delete a user"""
    try:
        user = User.objects.get(id=user_id)
        user.delete()
        return Response({'message': 'User rejected and deleted successfully'}, status=status.HTTP_200_OK)
    except User.DoesNotExist:
        return Response({'message': 'User not found'}, status=status.HTTP_404_NOT_FOUND)


class EcoChallengeViewSet(viewsets.ModelViewSet):
    queryset = EcoChallenge.objects.all().order_by('-date_assigned')
    serializer_class = EcoChallengeSerializer
    permission_classes = [permissions.AllowAny]   # adapt to your custom login

    def get_queryset(self):
        user = self.request.user
        # For your setup: if anonymous, show all (admin-like); if real user, filter
        if not user or user.is_anonymous or getattr(user, "is_admin", False):
            return EcoChallenge.objects.all().order_by('-date_assigned')
        return EcoChallenge.objects.filter(user=user).order_by('-date_assigned')

    def perform_create(self, serializer):
        # serializer.create() handles conversion from username -> user
        serializer.save()

    @action(detail=True, methods=['post'])
    def complete(self, request, pk=None):
        challenge = self.get_object()

        # Accept either user_id or username
        user_id = request.data.get("user_id")
        username = request.data.get("username")

        if not user_id and not username:
            return Response({"message": "user_id or username is required"}, status=status.HTTP_400_BAD_REQUEST)

        # resolve supplied identity to check ownership
        if user_id:
            try:
                user_obj = User.objects.get(id=int(user_id))
            except Exception:
                return Response({"message": "Invalid user_id"}, status=status.HTTP_400_BAD_REQUEST)
        else:
            try:
                user_obj = User.objects.get(username=username)
            except User.DoesNotExist:
                return Response({"message": "Invalid username"}, status=status.HTTP_400_BAD_REQUEST)

        if challenge.user.id != user_obj.id:
            return Response({"message": "You are not allowed to complete this challenge."}, status=status.HTTP_403_FORBIDDEN)

        # If already completed, return message
        if challenge.completed:
            return Response({"message": "Already completed"}, status=status.HTTP_400_BAD_REQUEST)

        # Mark as completed and save (model handles calculation)
        challenge.completed = True
        challenge.save()
        return Response(EcoChallengeSerializer(challenge).data, status=status.HTTP_200_OK)


@api_view(["GET"])
def leaderboard(request):
    """
    Returns leaderboard sorted by total points.
    """
    users = User.objects.filter(is_approved=True)
    data = []

    for user in users:
        challenges = EcoChallenge.objects.filter(user=user, completed=True)

        total_points = sum(c.total_points for c in challenges)
        carbon_saved = sum(c.carbon_reduced for c in challenges)
        completed_count = challenges.count()

        data.append({
            "username": user.username,
            "total_points": total_points,
            "carbon_saved": round(carbon_saved, 2),
            "completed_challenges": completed_count,
        })

    # Sort by total points (highest first)
    data = sorted(data, key=lambda x: x["total_points"], reverse=True)

    return Response(data)

class CarbonEmotionMapViewSet(viewsets.ModelViewSet):
    queryset = CarbonEmotionMap.objects.all().order_by("-date_logged")
    serializer_class = CarbonEmotionMapSerializer


class FoodCarbonTrackerViewSet(viewsets.ModelViewSet):
    queryset = FoodCarbonTracker.objects.all().order_by("-date_logged")
    serializer_class = FoodCarbonTrackerSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        user = self.request.user

        # If no authentication logic → return all
        if not user or user.is_anonymous or getattr(user, "is_admin", False):
            return FoodCarbonTracker.objects.all().order_by("-date_logged")

        # Normal user → see only their logs
        return FoodCarbonTracker.objects.filter(user=user).order_by("-date_logged")

    def perform_create(self, serializer):
        # Model's save() will auto-calc CO2, score & advice
        serializer.save()



class HomeApplianceEfficiencyViewSet(viewsets.ModelViewSet):
    queryset = HomeApplianceEfficiencyScore.objects.all().order_by("-date_logged")
    serializer_class = HomeApplianceEfficiencySerializer
    permission_classes = [permissions.AllowAny]  # change if needed

    def get_queryset(self):
        """
        Admin: sees all logs
        Normal user: sees only their logs
        """
        user = self.request.user

        # If anonymous or admin → return everything
        if not user or user.is_anonymous or getattr(user, "is_admin", False):
            return HomeApplianceEfficiencyScore.objects.all().order_by("-date_logged")

        # Otherwise → filter for logged-in user only
        return HomeApplianceEfficiencyScore.objects.filter(user=user).order_by("-date_logged")

    def perform_create(self, serializer):
        # Model auto-computes values during save()
        serializer.save()


