import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-24">
        <p className="eyebrow mb-4">The pipeline, made visible</p>
        <h1 className="font-display text-5xl md:text-6xl leading-[1.05] max-w-2xl">
          From application to offer,{" "}
          <span className="italic text-forest-500">without the guesswork.</span>
        </h1>
        <p className="text-gray-600 max-w-lg mt-6 text-lg">
          Bridge connects job seekers with recruiters through one clear pipeline —
          Applied, Shortlisted, Selected — so nobody wonders where they stand.
        </p>
        <div className="flex gap-3 mt-8">
          <Link
            to="/jobs"
            className="bg-forest-500 text-white px-6 py-3 rounded-md hover:bg-forest-600 transition-colors"
          >
            Browse open roles
          </Link>
          <Link
            to="/register"
            className="border border-border px-6 py-3 rounded-md hover:border-forest-400 transition-colors"
          >
            Post a job
          </Link>
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-8">
          {[
            {
              step: "01",
              title: "Build your profile",
              body: "Add your skills, education and experience, then upload a resume once — reuse it for every application.",
            },
            {
              step: "02",
              title: "Apply with clarity",
              body: "Search and filter roles by title, skill, location, or experience, and apply in a couple of clicks.",
            },
            {
              step: "03",
              title: "Track every stage",
              body: "Watch each application move along the rail: Applied, Shortlisted, and Selected or Rejected.",
            },
          ].map((item) => (
            <div key={item.step}>
              <span className="font-mono text-xs text-amber-500">{item.step}</span>
              <h3 className="font-display text-xl mt-2 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
