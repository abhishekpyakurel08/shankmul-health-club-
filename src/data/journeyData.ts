export interface JourneyExercise {
  id: string;
  title: string;
  muscleGroup: string;
  sets: string;
  reps: string;
  rest: string;
  imageUrl: string;
  instructions: string;
}

export interface JourneyDay {
  id: string;
  name: string;
  focus: string;
  heroImage: string;
  exercises: JourneyExercise[];
}

export interface Journey {
  title: string;
  subtitle: string;
  description: string;
  days: JourneyDay[];
}

export const journeyData: Journey = {
  title: "Start Your Journey",
  subtitle: "Beginner Friendly Workouts",
  description:
    "A perfect 3-day split designed to build a strong foundation, targeting all major muscle groups with proper recovery.",
  days: [
    {
      id: "day-1",
      name: "Day 1: Push Day",
      focus: "Chest & Triceps",
      heroImage: "/workouts/push-day.png",
      exercises: [
        {
          id: "ex-101",
          title: "Dumbbell Bench Press",
          muscleGroup: "Chest",
          sets: "3",
          reps: "10-12",
          rest: "60-90s",
          imageUrl:
            "https://images.unsplash.com/photo-1534368959876-26bf04f2c947?w=800&auto=format&fit=crop&q=80",
          instructions:
            "Lie flat on a bench, press dumbbells straight up over your chest, and lower them slowly until your elbows reach 90 degrees.",
        },
        {
          id: "ex-102",
          title: "Incline Dumbbell Flyes",
          muscleGroup: "Upper Chest",
          sets: "3",
          reps: "12",
          rest: "60s",
          imageUrl:
            "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&auto=format&fit=crop&q=80",
          instructions:
            "Set bench to a 30-degree incline. Open arms wide with a slight bend in elbows, then bring dumbbells together mimicking a hugging motion.",
        },
        {
          id: "ex-103",
          title: "Cable Tricep Pushdowns",
          muscleGroup: "Triceps",
          sets: "3",
          reps: "12-15",
          rest: "60s",
          imageUrl: "/workouts/cable-tricep-pushdown.png",
          instructions:
            "Keep your elbows pinned to your sides. Extend your arms down by flexing your triceps, pausing briefly at the bottom.",
        },
        {
          id: "ex-104",
          title: "Overhead Dumbbell Tricep Extension",
          muscleGroup: "Triceps",
          sets: "3",
          reps: "12",
          rest: "60s",
          imageUrl:
            "https://images.unsplash.com/photo-1616803689943-5601631c7fec?w=800&auto=format&fit=crop&q=80",
          instructions:
            "Hold a single dumbbell overhead with both hands. Lower it safely behind your head by bending at the elbows, then press back up.",
        },
      ],
    },
    {
      id: "day-2",
      name: "Day 2: Pull Day",
      focus: "Back & Biceps",
      heroImage: "/workouts/pull-day.png",
      exercises: [
        {
          id: "ex-201",
          title: "Lat Pulldown",
          muscleGroup: "Back (Lats)",
          sets: "3",
          reps: "10-12",
          rest: "60-90s",
          imageUrl:
            "https://images.unsplash.com/photo-1597347316205-36f6c451902a?w=800&auto=format&fit=crop&q=80",
          instructions:
            "Sit tall, pull the bar down toward your upper chest while squeezing your shoulder blades together. Avoid leaning back excessively.",
        },
        {
          id: "ex-202",
          title: "Seated Cable Row",
          muscleGroup: "Mid-Back",
          sets: "3",
          reps: "12",
          rest: "60-90s",
          imageUrl:
            "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800&auto=format&fit=crop&q=80",
          instructions:
            "Pull the handle toward your lower stomach. Keep your spine straight and drive back through your elbows.",
        },
        {
          id: "ex-203",
          title: "Dumbbell Bicep Curls",
          muscleGroup: "Biceps",
          sets: "3",
          reps: "12",
          rest: "60s",
          imageUrl:
            "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&auto=format&fit=crop&q=80",
          instructions:
            "Stand straight with weights at your sides. Curl the dumbbells up toward your shoulders, rotating your wrists upwards at the peak.",
        },
        {
          id: "ex-204",
          title: "Hammer Curls",
          muscleGroup: "Biceps & Forearms",
          sets: "3",
          reps: "12",
          rest: "60s",
          imageUrl: "/workouts/hammer-curls.png",
          instructions:
            "Keep your palms facing each other throughout the movement. Curl up to target the outer bicep and forearm thickness.",
        },
      ],
    },
    {
      id: "day-3",
      name: "Day 3: Legs Day",
      focus: "Quads, Hamstrings & Calves",
      heroImage: "/workouts/legs-day.png",
      exercises: [
        {
          id: "ex-301",
          title: "Goblet Squats",
          muscleGroup: "Quadriceps & Glutes",
          sets: "3",
          reps: "10-12",
          rest: "90s",
          imageUrl: "/workouts/goblet-squat.png",
          instructions:
            "Hold a single dumbbell vertically against your chest. Squat down until your thighs are parallel to the floor, keeping your heels flat.",
        },
        {
          id: "ex-302",
          title: "Romanian Deadlifts (RDLs)",
          muscleGroup: "Hamstrings & Glutes",
          sets: "3",
          reps: "10",
          rest: "90s",
          imageUrl:
            "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&auto=format&fit=crop&q=80",
          instructions:
            "Hinge forward at your hips, pushing your glutes back while keeping a flat back. Lower dumbbells down the front of your legs until you feel a stretch.",
        },
        {
          id: "ex-303",
          title: "Leg Press Machine",
          muscleGroup: "Quadriceps",
          sets: "3",
          reps: "12",
          rest: "60-90s",
          imageUrl:
            "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&auto=format&fit=crop&q=80",
          instructions:
            "Place feet shoulder-width apart on the sled. Lower the weight under control toward your chest, then press away without locking your knees.",
        },
        {
          id: "ex-304",
          title: "Standing Calf Raises",
          muscleGroup: "Calves",
          sets: "4",
          reps: "15",
          rest: "45-60s",
          imageUrl:
            "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=800&auto=format&fit=crop&q=80",
          instructions:
            "Press through the balls of your feet to raise your heels as high as possible. Pause at the peak, then lower slowly.",
        },
      ],
    },
  ],
};

export function getDayHeroImage(day: JourneyDay): string {
  return day.heroImage;
}

export function getJourneyDayById(id: string): JourneyDay | undefined {
  return journeyData.days.find((day) => day.id === id);
}
