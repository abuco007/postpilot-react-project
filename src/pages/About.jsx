function About() {
  return (
    <main className="page">
      <section className="page-heading about-heading">
        <div>
          <p className="eyebrow">About the project</p>
          <h1>PostPilot - Social Media Content Planner</h1>
        </div>
        <p>
          A clean React Vite final project that demonstrates components, state,
          routing, LocalStorage, forms, CRUD, and a small API integration.
        </p>
      </section>

      <section className="about-grid">
        <div className="panel about-summary">
          <h2>What the app does</h2>
          <p>
            Users can create planned social media posts, list them, edit them, delete
            them, filter them, and save the data locally in the browser.
          </p>
        </div>

        <div className="panel">
          <h2>React features used</h2>
          <ul className="feature-list">
            <li>React components for reusable UI sections</li>
            <li>useState for form, filter, and editing state</li>
            <li>useEffect for LocalStorage and API loading</li>
            <li>React Router for page navigation</li>
            <li>Fetch API for caption inspiration</li>
          </ul>
        </div>

        <div className="panel">
          <h2>Data saved for each post</h2>
          <ul className="feature-list">
            <li>Title and caption</li>
            <li>Platform and content type</li>
            <li>Publish date and time</li>
            <li>Workflow status</li>
          </ul>
        </div>
      </section>

      <section className="panel about-showcase">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Final project checklist</p>
            <h2>Requirements covered</h2>
          </div>
        </div>
        <div className="requirement-grid">
          <span>5+ Components</span>
          <span>useState</span>
          <span>useEffect</span>
          <span>Form input</span>
          <span>Data listing</span>
          <span>CRUD</span>
          <span>React Router</span>
          <span>LocalStorage</span>
          <span>API fetch</span>
          <span>README</span>
        </div>
      </section>

      <section className="tech-grid" aria-label="Technologies used">
        <div className="tech-card">
          <p className="eyebrow">Frontend</p>
          <h3>React + Vite</h3>
          <p>Reusable components and fast local development.</p>
        </div>
        <div className="tech-card">
          <p className="eyebrow">Data</p>
          <h3>LocalStorage</h3>
          <p>Saved posts stay available after refreshing the browser.</p>
        </div>
        <div className="tech-card">
          <p className="eyebrow">Integration</p>
          <h3>DummyJSON API</h3>
          <p>Caption inspiration is loaded from a public API endpoint.</p>
        </div>
      </section>
    </main>
  )
}

export default About
