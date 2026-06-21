import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Activity,
  CheckCircle,
  Clock,
  Dumbbell,
  Droplets,
  ListOrdered,
  Utensils,
  Moon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getJourneyDayById, getDayHeroImage } from "@/data/journeyData";
import { getDailyPlanByDayId } from "@/data/dailyPlanData";
import SEO from "@/components/SEO";

const EXERCISE_PLACEHOLDER =
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&auto=format&fit=crop";

const WorkoutDetail = () => {
  const { id } = useParams();
  const day = id ? getJourneyDayById(id) : undefined;
  const dailyPlan = id ? getDailyPlanByDayId(id) : undefined;

  if (!day) {
    return (
      <div className="pt-32 pb-20 text-center bg-slate-50 min-h-screen">
        <h1 className="text-3xl font-bold mb-4 text-slate-900">
          Workout Not Found
        </h1>
        <Link to="/#workouts">
          <Button className="bg-brand-orange text-white rounded-full px-8">
            Back to Workouts Guide
          </Button>
        </Link>
      </div>
    );
  }

  const heroImage = getDayHeroImage(day);
  const imageByExerciseId = Object.fromEntries(
    day.exercises.map((ex) => [ex.id, ex.imageUrl]),
  );

  const meta = dailyPlan?.dayMeta;
  const heroTitle = meta?.routineType ?? day.name;
  const heroFocus = meta?.targetFocus ?? day.focus;

  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      <SEO
        title={`${heroTitle} — Shankmul Health Club`}
        description={
          dailyPlan
            ? `Sample daily plan: ${heroFocus}. ${meta?.estimatedDuration}, ${meta?.difficulty}.`
            : `${day.focus} workout with ${day.exercises.length} exercises. Beginner-friendly gym plan.`
        }
        image={heroImage}
      />
      <div className="relative h-[450px] w-full overflow-hidden">
        <img
          src={heroImage}
          alt={heroTitle}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80 backdrop-blur-[1px]" />
        <div className="absolute inset-0 flex items-center justify-center pt-12">
          <div className="container mx-auto px-6 text-center">
            <Link
              to="/#workouts"
              className="inline-flex items-center text-white/80 hover:text-white mb-8 transition-colors font-medium group"
            >
              <ArrowLeft
                size={20}
                className="mr-2 group-hover:-translate-x-1 transition-transform"
              />
              Back to Workouts Guide
            </Link>
            {dailyPlan && (
              <p className="text-white/70 text-sm font-bold uppercase tracking-widest mb-3">
                Sample Daily Plan · {meta?.dayName}
              </p>
            )}
            <div className="flex flex-wrap justify-center gap-2 mb-6">
              <span className="bg-brand-orange px-6 py-2 rounded-full text-xs font-bold text-white uppercase tracking-widest shadow-xl shadow-brand-orange/20">
                {heroFocus}
              </span>
              {meta?.difficulty && (
                <span className="bg-white/15 px-6 py-2 rounded-full text-xs font-bold text-white uppercase tracking-widest backdrop-blur-sm">
                  {meta.difficulty}
                </span>
              )}
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold font-display text-white mb-6 uppercase tracking-tight">
              {heroTitle}
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-white/90 text-base sm:text-lg">
              {meta?.estimatedDuration && (
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <Clock size={20} className="text-brand-orange" />
                  </div>
                  <span className="font-bold">{meta.estimatedDuration}</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Dumbbell size={20} className="text-brand-orange" />
                </div>
                <span className="font-bold">
                  {dailyPlan?.detailedExercises.length ?? day.exercises.length}{" "}
                  Exercises
                </span>
              </div>
              {meta?.recommendedHydration && (
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <Droplets size={20} className="text-brand-blue" />
                  </div>
                  <span className="font-bold text-sm sm:text-base">
                    {meta.recommendedHydration}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 -mt-16 relative z-10">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {dailyPlan ? (
              <>
                <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-xl shadow-slate-200/50 border border-slate-100">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-1.5 h-8 bg-brand-orange rounded-full" />
                    <h2 className="text-3xl font-bold font-display text-slate-900">
                      Preparation
                    </h2>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900 mb-2">
                        <Utensils size={20} className="text-brand-orange" />
                        Pre-Workout Nutrition
                      </h3>
                      <p className="text-slate-600 leading-relaxed">
                        {dailyPlan.preparation.preWorkoutNutrition}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 mb-3">
                        Mobility Warm-up
                      </h3>
                      <ul className="space-y-2">
                        {dailyPlan.preparation.mobilityWarmup.map((item) => (
                          <li
                            key={item}
                            className="flex gap-3 text-slate-600 leading-relaxed"
                          >
                            <CheckCircle
                              size={18}
                              className="text-green-500 shrink-0 mt-0.5"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-xl shadow-slate-200/50 border border-slate-100">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-1.5 h-8 bg-brand-blue rounded-full" />
                    <h2 className="text-3xl font-bold font-display text-slate-900">
                      Session Schedule
                    </h2>
                  </div>
                  <div className="space-y-4">
                    {dailyPlan.schedule.map((block, index) => (
                      <div
                        key={block.phase}
                        className="flex gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100"
                      >
                        <div className="w-10 h-10 rounded-xl bg-brand-blue/10 text-brand-blue font-bold flex items-center justify-center shrink-0">
                          {index + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <h3 className="font-bold text-slate-900">
                              {block.phase}
                            </h3>
                            <span className="text-xs font-bold uppercase tracking-wider text-brand-orange bg-orange-50 px-2 py-0.5 rounded-full">
                              {block.duration}
                            </span>
                          </div>
                          <p className="text-slate-600 text-sm leading-relaxed">
                            {block.activity}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <h2 className="text-3xl font-bold font-display text-slate-900 px-4 flex items-center gap-3">
                    <ListOrdered className="text-brand-orange" />
                    Detailed Exercises
                  </h2>
                  {dailyPlan.detailedExercises.map((exercise) => {
                    const imageUrl = imageByExerciseId[exercise.id]?.trim();
                    return (
                      <div
                        key={exercise.id}
                        className="bg-white rounded-[40px] p-6 md:p-8 shadow-xl shadow-slate-200/50 border border-slate-100"
                      >
                        <div className="flex flex-col lg:flex-row gap-8">
                          <div className="w-full lg:w-48 aspect-video lg:aspect-square rounded-3xl overflow-hidden shrink-0 border border-slate-50 relative bg-slate-100">
                            <img
                              src={imageUrl || EXERCISE_PLACEHOLDER}
                              alt={exercise.title}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute bottom-3 left-3 w-10 h-10 rounded-2xl bg-white/90 backdrop-blur-md shadow-lg flex items-center justify-center font-bold text-slate-900 border border-white">
                              {exercise.sequenceOrder}
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <span className="text-xs font-bold uppercase tracking-wider text-brand-orange bg-orange-50 px-3 py-1 rounded-full">
                              {exercise.muscleGroup}
                            </span>
                            <h3 className="text-2xl font-bold text-slate-900 mt-3 mb-4">
                              {exercise.title}
                            </h3>
                            <div className="flex flex-wrap gap-3 mb-6">
                              <Stat
                                label="Sets"
                                value={String(exercise.sets)}
                              />
                              <Stat
                                label="Reps"
                                value={String(exercise.reps)}
                              />
                              <Stat
                                label="Rest"
                                value={exercise.targetRestPeriod}
                              />
                            </div>
                            <p className="text-sm text-slate-500 mb-4">
                              <span className="font-bold text-slate-700">
                                Tempo:
                              </span>{" "}
                              {exercise.tempo}
                            </p>
                            <div className="space-y-4 text-slate-600 leading-relaxed">
                              <ExecutionBlock
                                title="Setup"
                                text={exercise.executionDetails.setup}
                              />
                              <ExecutionBlock
                                title="Movement"
                                text={exercise.executionDetails.movement}
                              />
                              <ExecutionBlock
                                title="Safety"
                                text={exercise.executionDetails.safetyNote}
                                highlight
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              <>
                <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-xl shadow-slate-200/50 border border-slate-100">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-1.5 h-8 bg-brand-orange rounded-full" />
                    <h2 className="text-3xl font-bold font-display text-slate-900">
                      Session Focus
                    </h2>
                  </div>
                  <p className="text-slate-600 text-lg leading-relaxed">
                    Today&apos;s session targets <strong>{day.focus}</strong>.
                    Complete all exercises with controlled form and the rest
                    periods listed below.
                  </p>
                </div>
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold font-display text-slate-900 px-4">
                    The Exercises
                  </h2>
                  {day.exercises.map((exercise, index) => (
                    <SimpleExerciseCard
                      key={exercise.id}
                      exercise={exercise}
                      index={index}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white rounded-[40px] p-8 md:p-10 shadow-xl shadow-slate-200/50 border border-slate-100 border-t-8 border-t-green-500 sticky top-24">
              <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-6">
                <CheckCircle className="text-green-500" size={32} />
              </div>
              <h2 className="text-2xl font-bold font-display text-slate-900 mb-4">
                {dailyPlan ? "Recovery Guidelines" : "Recovery Tip"}
              </h2>
              {dailyPlan ? (
                <div className="space-y-6 text-slate-500 text-base leading-relaxed mb-10">
                  <div>
                    <h3 className="flex items-center gap-2 font-bold text-slate-800 mb-2">
                      <Utensils size={18} className="text-brand-orange" />
                      Post-Workout Nutrition
                    </h3>
                    <p>{dailyPlan.recoveryGuidelines.postWorkoutNutrition}</p>
                  </div>
                  <div>
                    <h3 className="flex items-center gap-2 font-bold text-slate-800 mb-2">
                      <Moon size={18} className="text-brand-blue" />
                      Sleep
                    </h3>
                    <p>{dailyPlan.recoveryGuidelines.sleepRequirement}</p>
                  </div>
                </div>
              ) : (
                <p className="text-slate-500 text-lg leading-relaxed mb-10">
                  Rest at least one day before repeating this muscle group.
                  Hydrate well and stretch for 5–10 minutes after your session.
                </p>
              )}
              <a
                href="https://wa.me/9779743223799"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="w-full bg-slate-900 text-white rounded-full h-16 font-bold text-lg hover:bg-brand-orange transition-all hover:scale-[1.02] shadow-xl shadow-slate-900/10">
                  {dailyPlan ? "Get Trainer Support" : "Log This Workout"}
                </Button>
              </a>
            </div>
            {dailyPlan && (
              <div className="bg-slate-900 rounded-[32px] p-6 text-white">
                <Activity className="text-brand-orange mb-3" size={28} />
                <p className="text-sm text-white/70 uppercase tracking-widest font-bold mb-1">
                  3-Day Split
                </p>
                <p className="text-lg font-bold leading-snug">
                  Complete Pull and Legs days before repeating this push
                  session.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-20 text-center pb-20">
          <p className="text-slate-500 font-medium mb-6 italic">
            Ready for the next day?
          </p>
          <Link to="/#workouts">
            <Button className="bg-white text-slate-900 border-2 border-slate-200 hover:border-brand-orange hover:text-brand-orange px-10 h-16 rounded-full text-lg font-bold transition-all">
              Browse All Workout Days
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-slate-50 border border-slate-100 rounded-2xl px-5 py-3">
      <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">
        {label}
      </span>
      <span className="text-xl font-bold text-slate-900">{value}</span>
    </div>
  );
}

function ExecutionBlock({
  title,
  text,
  highlight,
}: {
  title: string;
  text: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={
        highlight ? "p-4 rounded-2xl bg-amber-50 border border-amber-100" : ""
      }
    >
      <p className="text-sm font-bold text-slate-800 mb-1">{title}</p>
      <p className="text-sm">{text}</p>
    </div>
  );
}

function SimpleExerciseCard({
  exercise,
  index,
}: {
  exercise: {
    id: string;
    title: string;
    muscleGroup: string;
    sets: string;
    reps: string;
    rest: string;
    imageUrl: string;
    instructions: string;
  };
  index: number;
}) {
  return (
    <div className="bg-white rounded-[40px] p-6 md:p-8 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col md:flex-row items-center gap-8">
      <div className="w-full md:w-48 aspect-video md:aspect-square rounded-3xl overflow-hidden shrink-0 border border-slate-50 relative bg-slate-100">
        <img
          src={exercise.imageUrl.trim() || EXERCISE_PLACEHOLDER}
          alt={exercise.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-3 left-3 w-10 h-10 rounded-2xl bg-white/90 backdrop-blur-md shadow-lg flex items-center justify-center font-bold text-slate-900 border border-white">
          {index + 1}
        </div>
      </div>
      <div className="flex-1">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-orange bg-orange-50 px-3 py-1 rounded-full">
          {exercise.muscleGroup}
        </span>
        <h3 className="text-2xl font-bold text-slate-900 mt-2 mb-3">
          {exercise.title}
        </h3>
        <p className="text-slate-500 text-lg leading-relaxed mb-6">
          {exercise.instructions}
        </p>
        <div className="flex flex-wrap gap-4">
          <Stat label="Sets" value={exercise.sets} />
          <Stat label="Reps" value={exercise.reps} />
          <Stat label="Rest" value={exercise.rest} />
        </div>
      </div>
    </div>
  );
}

export default WorkoutDetail;
