from rest_framework import serializers
from .models import User, EcoChallenge, CarbonEmotionMap, FoodCarbonTracker, HomeApplianceEfficiencyScore


# -------------------- User Serializer --------------------
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'is_approved']


# -------------------- EcoChallenge Serializer --------------------

class EcoChallengeSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)

    # Accept username or user ID
    user = serializers.CharField()

    class Meta:
        model = EcoChallenge
        fields = [
            'id', 'user', 'username',
            'challenge_type', 'description', 'difficulty',
            'completed', 'date_assigned', 'date_completed',
            'carbon_reduced', 'streak_bonus',
            'points_earned', 'total_points'
        ]
        extra_kwargs = {
            'description': {'required': False}
        }

    def validate_user(self, value):
        """
        Accept username or numeric id.
        Convert to actual User object.
        """
        # Case 1: value is numeric string → user ID
        if value.isdigit():
            try:
                return User.objects.get(id=int(value))
            except User.DoesNotExist:
                raise serializers.ValidationError("User ID not found")

        # Case 2: value is username
        try:
            return User.objects.get(username=value)
        except User.DoesNotExist:
            raise serializers.ValidationError("Username not found")

    def create(self, validated_data):
        # user is already converted to a User object in validate_user()
        if not validated_data.get("description"):
            validated_data["description"] = (
                f"Complete {validated_data.get('challenge_type')} challenge"
            )

        return super().create(validated_data)

# -------------------- CarbonEmotionMap Serializer ----------------

class CarbonEmotionMapSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source="user.username", read_only=True)

    class Meta:
        model = CarbonEmotionMap
        fields = [
            "id",
            "user",
            "username",
            "mood",
            "behavior",
            "mood_intensity",
            "predicted_co2_risk",
            "stress_level",
            "positivity_index",
            "behavior_comment",
            "date_logged",
        ]
        read_only_fields = [
            "predicted_co2_risk",
            "stress_level",
            "positivity_index",
            "behavior_comment",
            "date_logged",
        ]


# -------------------- FoodCarbonTracker Serializer ----------------

class FoodCarbonTrackerSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source="user.username", read_only=True)

    class Meta:
        model = FoodCarbonTracker
        fields = [
            "id",
            "user",
            "username",
            "food_type",
            "servings",
            "carbon_generated",
            "sustainability_score",
            "advice",
            "date_logged",
        ]
        read_only_fields = [
            "carbon_generated",
            "sustainability_score",
            "advice",
            "date_logged",
        ]

# --------------------  HomeApplianceEfficiency Serializer ----------------

class HomeApplianceEfficiencySerializer(serializers.ModelSerializer):
    username = serializers.CharField(source="user.username", read_only=True)

    class Meta:
        model = HomeApplianceEfficiencyScore
        fields = [
            "id",
            "user",
            "username",
            "appliance",
            "energy_rating",
            "daily_usage_hours",
            "estimated_co2",
            "efficiency_score",
            "suggestion",
            "date_logged",
        ]
        read_only_fields = [
            "estimated_co2",
            "efficiency_score",
            "suggestion",
            "date_logged",
        ]

