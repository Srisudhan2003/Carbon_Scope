from django.db import models
from django.utils import timezone


# -------------------- User Model--------------------
class User(models.Model):
    username = models.CharField(max_length=100, unique=True)
    password = models.CharField(max_length=255)
    is_approved = models.BooleanField(default=False)
    is_admin = models.BooleanField(default=False)

    def __str__(self):
        return self.username



# -------------------- Eco Challenge Model --------------------
class EcoChallenge(models.Model):
    CHALLENGE_CHOICES = [
        ("walk", "Walk instead of using vehicle"),
        ("plant", "Plant a tree"),
        ("recycle", "Recycle household waste"),
        ("save_energy", "Reduce electricity usage for 3 hrs"),
        ("public_transport", "Use bus/train for commute"),
        ("water_save", "Save 20 liters of water in a day"),
    ]

    DIFFICULTY_LEVEL = [
        ("easy", "Easy"),
        ("medium", "Medium"),
        ("hard", "Hard"),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE)
    challenge_type = models.CharField(max_length=50, choices=CHALLENGE_CHOICES)
    difficulty = models.CharField(max_length=20, choices=DIFFICULTY_LEVEL, default="easy")
    description = models.TextField(blank=True, default="")
    completed = models.BooleanField(default=False)
    date_assigned = models.DateTimeField(default=timezone.now)
    date_completed = models.DateTimeField(blank=True, null=True)

    carbon_reduced = models.FloatField(default=0.0)
    streak_bonus = models.IntegerField(default=0)
    points_earned = models.IntegerField(default=0)
    total_points = models.IntegerField(default=0)

    def save(self, *args, **kwargs):
        # Auto-generate description if empty
        if not self.description:
            desc_map = {
                "walk": "Walk 2 km instead of using a bike or car.",
                "plant": "Plant a sapling and water it for 7 days.",
                "recycle": "Sort and recycle household waste today.",
                "save_energy": "Turn off unused appliances for 3 hours.",
                "public_transport": "Use public transport instead of personal vehicle.",
                "water_save": "Reduce water usage by 20 liters today.",
            }
            self.description = desc_map.get(self.challenge_type, "Do an eco-friendly task today.")

        # If becoming completed now, compute carbon/points
        if self.completed and not self.date_completed:
            self.date_completed = timezone.now()

            carbon_values = {
                "walk": 1.2,
                "plant": 10,
                "recycle": 2.5,
                "save_energy": 1,
                "public_transport": 3.8,
                "water_save": 0.5,
            }
            self.carbon_reduced = carbon_values.get(self.challenge_type, 0)

            base_points = {"easy": 10, "medium": 20, "hard": 40}
            self.points_earned = base_points.get(self.difficulty, 10)

            # streak bonus based on previous completed challenge
            last_challenge = EcoChallenge.objects.filter(user=self.user, completed=True).order_by(
                "-date_completed").first()
            self.streak_bonus = 0
            if last_challenge and last_challenge.date_completed:
                time_diff = timezone.now() - last_challenge.date_completed
                if time_diff.total_seconds() <= 24 * 3600:
                    self.streak_bonus = 5

            self.total_points = self.points_earned + self.streak_bonus

        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.user.username} - {self.challenge_type}"

# -------------------- Carbon Emotion Map Model --------------------

class CarbonEmotionMap(models.Model):

    MOODS = [
        ("happy", "Happy"),
        ("neutral", "Neutral"),
        ("stressed", "Stressed"),
        ("sad", "Sad"),
        ("energetic", "Energetic"),
        ("angry", "Angry"),
        ("anxious", "Anxious"),
    ]

    BEHAVIOR_TYPES = [
        ("travel", "Travel Decision"),
        ("food", "Food Choice"),
        ("shopping", "Shopping Behavior"),
        ("energy", "Home Energy Use"),
        ("social", "Social Media / Online Time"),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE)

    mood = models.CharField(max_length=20, choices=MOODS)
    behavior = models.CharField(max_length=50, choices=BEHAVIOR_TYPES)
    mood_intensity = models.IntegerField(default=1)  # 1 to 10 scale (psychology-based)

    predicted_co2_risk = models.FloatField(default=0.0)
    behavior_comment = models.TextField(blank=True, null=True)

    stress_level = models.FloatField(default=0.0)  # extra uniqueness
    positivity_index = models.FloatField(default=0.0)  # positive psychology score

    date_logged = models.DateTimeField(default=timezone.now)

    def save(self, *args, **kwargs):

        # Mood base carbon impact score
        mood_scores = {
            "happy": 0.7,
            "neutral": 1.0,
            "stressed": 1.8,
            "sad": 1.4,
            "energetic": 0.6,
            "angry": 2.0,
            "anxious": 1.6,
        }

        # Behavior multipliers
        behavior_scores = {
            "travel": 2.0,
            "food": 1.3,
            "shopping": 1.7,
            "energy": 1.1,
            "social": 1.0,
        }

        mood_factor = mood_scores.get(self.mood, 1)
        behavior_factor = behavior_scores.get(self.behavior, 1)

        # Predicted CO₂ risk (psychology × behavior × mood intensity)
        self.predicted_co2_risk = round(
            (mood_factor * behavior_factor * self.mood_intensity), 2
        )

        # Stress level grows if the combination is harmful
        self.stress_level = round(
            mood_factor * self.mood_intensity * 0.8,
            2
        )

        #Positivity index (unique metric)
        positivity_reference = {
            "happy": 1.5,
            "energetic": 1.3,
            "neutral": 1.0,
            "sad": 0.7,
            "stressed": 0.5,
            "anxious": 0.6,
            "angry": 0.4,
        }

        self.positivity_index = round(
            positivity_reference.get(self.mood, 1) - (self.stress_level * 0.05),
            2
        )

        # Personalized behavior-based suggestion (AI-like)
        if self.predicted_co2_risk >= 15:
            self.behavior_comment = (
                "⚠ High emotional-carbon risk! Avoid travel and shopping today. "
                "Try breathing exercises or a short walk."
            )
        elif self.predicted_co2_risk >= 8:
            self.behavior_comment = (
                "Moderate CO₂ risk. You might overspend or overuse energy. "
                "Stay mindful and hydrated."
            )
        else:
            self.behavior_comment = (
                "Low carbon-emotion risk. You are emotionally stable and "
                "likely to make eco-friendly decisions. Keep it up!"
            )

        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.user.username} ({self.mood})"



# -------------------- Food Carbon Tracker Model --------------------

class FoodCarbonTracker(models.Model):

    FOOD_TYPES = [
        ("meat", "Meat"),
        ("dairy", "Dairy"),
        ("processed", "Processed Food"),
        ("vegetarian", "Vegetarian"),
        ("vegan", "Vegan"),
        ("beverages", "Beverages"),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE)
    food_type = models.CharField(max_length=50, choices=FOOD_TYPES)
    servings = models.IntegerField(default=1)

    carbon_generated = models.FloatField(default=0.0)
    sustainability_score = models.IntegerField(default=0)
    advice = models.TextField(blank=True)

    date_logged = models.DateTimeField(default=timezone.now)

    def save(self, *args, **kwargs):

        # Base carbon emission per serving (kg CO₂ equivalent)
        base = {
            "meat": 6.0,
            "dairy": 2.0,
            "processed": 3.5,
            "vegetarian": 1.2,
            "vegan": 0.8,
            "beverages": 1.0,
        }

        # Calculate CO₂ generated
        base_value = base.get(self.food_type, 1.0)
        self.carbon_generated = round(base_value * self.servings, 2)

        # Calculate sustainability score (1 = bad, 10 = excellent)
        if self.carbon_generated <= 2:
            self.sustainability_score = 9
        elif self.carbon_generated <= 4:
            self.sustainability_score = 6
        else:
            self.sustainability_score = 3

        # Smart food advice
        if self.food_type == "meat":
            self.advice = "Reducing meat intake can greatly lower your carbon footprint."
        elif self.food_type == "processed":
            self.advice = "Try replacing processed foods with fresh alternatives."
        elif self.food_type == "dairy":
            self.advice = "Consider plant-based alternatives to reduce CO₂ emissions."
        else:
            self.advice = "Great choice! This is an eco-friendly food option."

        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.user.username} - {self.food_type} ({self.servings} servings)"

# -------------------- Home Appliance Efficiency Score Model --------------------

class HomeApplianceEfficiencyScore(models.Model):

    APPLIANCES = [
        ("ac", "Air Conditioner"),
        ("fridge", "Refrigerator"),
        ("washing_machine", "Washing Machine"),
        ("tv", "Television"),
        ("fan", "Ceiling Fan"),
        ("computer", "Laptop / PC"),
        ("geyser", "Water Heater"),
        ("lights", "Home Lights"),
    ]

    ENERGY_RATING = [
        (1, "1 Star"),
        (2, "2 Star"),
        (3, "3 Star"),
        (4, "4 Star"),
        (5, "5 Star"),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE)

    appliance = models.CharField(max_length=50, choices=APPLIANCES)
    energy_rating = models.IntegerField(choices=ENERGY_RATING, default=3)
    daily_usage_hours = models.FloatField(default=1.0)

    # Auto-calculated fields
    estimated_co2 = models.FloatField(default=0.0)
    efficiency_score = models.IntegerField(default=0)   # 1–10
    suggestion = models.TextField(blank=True)

    date_logged = models.DateTimeField(default=timezone.now)

    def save(self, *args, **kwargs):

        # Base CO₂ per hour for appliances (kg/hour)
        appliance_base = {
            "ac": 1.5,
            "fridge": 0.2,
            "washing_machine": 0.6,
            "tv": 0.12,
            "fan": 0.04,
            "computer": 0.15,
            "geyser": 1.2,
            "lights": 0.05,
        }

        base = appliance_base.get(self.appliance, 0.1)

        # Lower CO₂ if appliance has higher star rating
        efficiency_factor = (6 - self.energy_rating) / 5  # 1-star = high CO₂, 5-star = low CO₂

        self.estimated_co2 = round(base * self.daily_usage_hours * efficiency_factor, 2)

        # Efficiency score (1–10)
        score_raw = 10 - (self.estimated_co2 * 1.5)
        self.efficiency_score = max(1, min(10, int(score_raw)))

        # Smart suggestions
        if self.energy_rating <= 2:
            self.suggestion = "⚠ Your appliance has a low energy rating. Upgrading to 4⭐ or 5⭐ saves power."
        elif self.daily_usage_hours > 6:
            self.suggestion = "⏱ Reduce usage time to save electricity and carbon."
        elif self.efficiency_score >= 8:
            self.suggestion = "💚 Excellent! Your appliance is highly energy-efficient."
        else:
            self.suggestion = "🔋 Moderate efficiency. Ensure regular maintenance for better performance."

        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.user.username} - {self.appliance}"


