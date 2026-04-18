import Nav from "../components/Nav";

const AboutPage = () => {
  return (
    <div>

      <main>
        <section>
          <h2>What I Love About Coding</h2>
          <p>
            Coding allows me to turn ideas into functional solutions.
            It challenges my logic and creativity at the same time.
          </p>

          <img
            src="/assets/coding1.jpg"
            alt="Student coding"
            className="content-img"
          />
        </section>

        <section>
          <h2>My Learning Journey</h2>
          <ol>
            <li>Started with basic HTML</li>
            <li>Learned CSS styling and layouts</li>
            <li>Built basic projects</li>
            <li>Explored responsive design</li>
          </ol>

          <img
            src="/assets/coding2.jpg"
            alt="Student coding"
            className="content-img"
          />
        </section>

        <blockquote>
          “Code is like humor. When you have to explain it, it’s bad.”
        </blockquote>
      </main>

      <footer>
        <p>© 2026 Vincent Mar Ollero</p>
      </footer>
    </div>
  );
};

export default AboutPage;