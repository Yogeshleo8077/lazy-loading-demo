function About() {
  return (
    <div style={{ padding: "1rem" }}>
      <h2>About This App</h2>
      <p>
        This page is lazy loaded using <code>React.lazy</code> and{" "}
        <code>Suspense</code>. It is not included in the initial bundle.
      </p>
      <p>
        In a real project, this could be a big dashboard, settings screen, or
        analytics page that you don't want to load on the first render.
      </p>
    </div>
  );
}

export default About;
