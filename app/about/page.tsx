import Link from 'next/link';

export default function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto p-6 md:p-10 space-y-8">
      {/* Section 1: About Me */}
      <section className="bg-white border border-stone-200 rounded-xl p-6 md:p-8 shadow-xs space-y-5">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-2.5 py-1 rounded">
            About Me
          </span>
          <h1 className="text-2xl md:text-3xl font-bold text-stone-900 tracking-tight pt-1">
            Craft, Process, and Classroom Practice
          </h1>
        </div>

        <div className="space-y-4 text-sm md:text-base text-stone-700 leading-relaxed">
          <p>
            Over more than 20 years of teaching in the United States and abroad, I have always been drawn to the mechanics of how people actually learn—the clear, step-by-step process that moves a learner from confusion to mastery, not just in mathematics, but across every subject.
          </p>

          <p>
            Long before frameworks like student-centered classrooms, cooperative learning, or skills-based instruction became widespread, I was experimenting with ways to break complex ideas down into concrete actions students could practice together. Today, those instructional approaches are widely encouraged, yet teachers are rarely given the dedicated training or planning time needed to consistently dissect state standards and translate them into hands-on tasks across an entire academic year.
          </p>

          <p>
            Currently, I am serving as an AmeriCorps volunteer and preparing to re-enter graduate school next year—continuing a career focused on practical instruction, learner support, and turning high-level educational goals into work that happens on the ground.
          </p>
        </div>
      </section>

      {/* Section 2: About the App */}
      <section className="bg-white border border-stone-200 rounded-xl p-6 md:p-8 shadow-xs space-y-5">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-2.5 py-1 rounded">
            About the App
          </span>
          <h2 className="text-xl md:text-2xl font-bold text-stone-900 tracking-tight pt-1">
            Why SkillDrill Produces What It Does
          </h2>
        </div>

        <div className="space-y-4 text-sm md:text-base text-stone-700 leading-relaxed">
          <p>
            Education buzzwords like <strong className="text-stone-900">&ldquo;student-centered,&rdquo;</strong> <strong className="text-stone-900">&ldquo;cooperative,&rdquo;</strong> and <strong className="text-stone-900">&ldquo;skills-based&rdquo;</strong> sound compelling in theory, but they can stay frustratingly abstract when you are standing in front of a class with a standard code and a tight clock. SkillDrill translates those concepts into concrete, 10-minute execution blocks paired with raw 9-card input decks so students do the active work while teachers coach and model.
          </p>

          <p>
            Just as importantly, real classrooms include learners with diverse language backgrounds and varying developmental needs. Every block is shaped to surface inclusive design and scaffolding alongside clear steps and live teacher demonstrations—helping teachers lower unnecessary friction without watering down the target skill.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs pt-1">
          <div className="bg-[#F7F5F2] border border-stone-200 rounded-lg p-4 space-y-1">
            <h3 className="font-bold text-stone-900">Abstracts Made Concrete</h3>
            <p className="text-stone-600 leading-relaxed">
              Turns student-centered, cooperative, and skills-based principles into timed 10-minute routines rather than vague intentions.
            </p>
          </div>
          <div className="bg-[#F7F5F2] border border-stone-200 rounded-lg p-4 space-y-1">
            <h3 className="font-bold text-stone-900">Language &amp; Developmental Fit</h3>
            <p className="text-stone-600 leading-relaxed">
              Builds accommodations, accessible entry points, and scaffolding directly into the activity design.
            </p>
          </div>
          <div className="bg-[#F7F5F2] border border-stone-200 rounded-lg p-4 space-y-1">
            <h3 className="font-bold text-stone-900">Raw Inputs Over Busywork</h3>
            <p className="text-stone-600 leading-relaxed">
              Separates student execution steps from 9-card raw material decks so learners sort, test, and apply data hands-on.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: About the Future */}
      <section className="bg-white border border-stone-200 rounded-xl p-6 md:p-8 shadow-xs space-y-5">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-2.5 py-1 rounded">
            About the Future
          </span>
          <h2 className="text-xl md:text-2xl font-bold text-stone-900 tracking-tight pt-1">
            Scaling the Architecture and the Classroom Reach
          </h2>
        </div>

        <div className="space-y-4 text-sm md:text-base text-stone-700 leading-relaxed">
          <p>
            Under the hood, moving from free-tier AI routing to a paid model is a foundational upgrade. Relying on shared free endpoints can introduce latency, rate bottlenecks, and inconsistent response reliability—shifting to paid model access will make generation faster, steadier, and dependable enough for live planning and workshop environments.
          </p>

          <p>
            With a stronger engine in place, SkillDrill can expand both in instructional scope and audience:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="bg-stone-50 border border-stone-200/80 rounded-lg p-4 space-y-1">
            <h3 className="font-bold text-stone-900">Full-Week &amp; Multi-Standard Arcs</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Expanding beyond a single 30-minute sequence into multi-day lesson arcs that weave together complementary standards taught during the same week.
            </p>
          </div>
          <div className="bg-stone-50 border border-stone-200/80 rounded-lg p-4 space-y-1">
            <h3 className="font-bold text-stone-900">Adult, Vocational &amp; PD Workshops</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Adapting the 10-minute micro-drill format for workforce training, technical and vocational programs, and hands-on educator professional development.
            </p>
          </div>
          <div className="bg-stone-50 border border-stone-200/80 rounded-lg p-4 space-y-1">
            <h3 className="font-bold text-stone-900">Paid AI Reliability</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Transitioning from free-tier models to dedicated paid API access to reduce slowdowns, bottlenecks, and generation hiccups.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs text-stone-500">
            Ready to test a standard across three 10-minute blocks?
          </span>
          <Link
            href="/"
            className="bg-amber-700 hover:bg-amber-800 text-white font-semibold text-xs px-4 py-2.5 rounded-lg shadow-xs transition"
          >
            Open the Generator
          </Link>
        </div>
      </section>
    </main>
  );
}
