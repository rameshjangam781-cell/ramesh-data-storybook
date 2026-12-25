import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/portfolio/About";
import { Background } from "@/components/portfolio/Background";
import { Certifications } from "@/components/portfolio/Certifications";
import { Contact } from "@/components/portfolio/Contact";
import { Education, Experience } from "@/components/portfolio/Experience";
import { Footer } from "@/components/portfolio/Footer";
import { Hero } from "@/components/portfolio/Hero";
import { Navbar } from "@/components/portfolio/Navbar";
import { Projects } from "@/components/portfolio/Projects";
import { Skills } from "@/components/portfolio/Skills";
import { WhyMe } from "@/components/portfolio/WhyMe";

const title = "Jangam Ramesh | Data Analyst Portfolio";
const description =
  "Data Analyst in Bengaluru skilled in SQL, Power BI, Tableau, Excel and Python. Explore dashboards, projects, certifications and get in touch.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Background />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Education />
        <WhyMe />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
