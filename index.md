---
layout: default
---

<div class="container">

  <!-- HERO + ABOUT merged -->
  <section class="hero" id="about">
    <div class="hero-left">
      <div class="avatar-wrap">
        <img src="{{ '/assets/images/DSC01342.jpg' | relative_url }}" alt="Photo of {{ site.author.name }}" class="avatar-img" width="120" height="120" />
      </div>
      <div class="hero-meta">
        <span class="meta-item">📍 {{ site.author.location }}</span>
        <span class="meta-item">🔧 {{ site.author.status }}</span>
      </div>
    </div>
    <div class="hero-right">
      <div class="hero-tag">full-stack developer / systems builder</div>
      <h1>Complete systems,<br><span>from the database to the browser.</span></h1>
      <p class="hero-desc">I build software end to end: REST APIs in C# and ASP.NET Core, interfaces in React and TypeScript, PostgreSQL data models, automated tests, and the Docker and CI pipeline that ships them. My latest project runs a real family business, from the customer's first quote to the owners' monthly finances.</p>
      <p class="hero-desc">I started close to the metal, writing C for terminals and microcontrollers. That background shapes how I work on the web: I keep business rules explicit and testable, make the system secure by default, and want to understand what happens beneath every abstraction I use.</p>
      <div class="hero-badges">
        <span class="badge">C# / .NET</span>
        <span class="badge">React</span>
        <span class="badge">TypeScript</span>
        <span class="badge">PostgreSQL</span>
        <span class="badge">Docker</span>
        <span class="badge">C</span>
      </div>
    </div>
  </section>

  <!-- APPROACH -->
  <section class="section" id="approach">
    <div class="section-label">// how I build</div>
    <div class="approach-grid">
      <div class="approach-box">
        <div class="approach-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="4" width="18" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/><line x1="7" y1="7.5" x2="7.01" y2="7.5"/><line x1="7" y1="16.5" x2="7.01" y2="16.5"/></svg>
        </div>
        <div>
          <h3>Logic on the server</h3>
          <p>Prices, totals and rules are calculated by the API, in small classes I can test on their own.</p>
        </div>
      </div>
      <div class="approach-box">
        <div class="approach-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
        </div>
        <div>
          <h3>Secure by default</h3>
          <p>Every route is private until I open it on purpose, and a test guards that list.</p>
        </div>
      </div>
      <div class="approach-box">
        <div class="approach-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><line x1="7" y1="15" x2="17" y2="15"/></svg>
        </div>
        <div>
          <h3>Tested on every push</h3>
          <p>Unit and integration tests run in CI next to the lint and the Docker build.</p>
        </div>
      </div>
      <div class="approach-box">
        <div class="approach-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><polyline points="3 8 12 13 21 8"/><line x1="12" y1="13" x2="12" y2="21"/></svg>
        </div>
        <div>
          <h3>Simple to ship</h3>
          <p>One Docker image and one address. Database changes are tried on a copy before production.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- PROJECTS -->
  <section class="section" id="projects">
    <div class="section-head">
      <div class="section-label">// projects</div>
      <div class="carousel-nav">
        <button type="button" class="carousel-btn" data-carousel-prev aria-label="Previous project">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        <button type="button" class="carousel-btn" data-carousel-next aria-label="Next project">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
      </div>
    </div>
    <div class="carousel" data-carousel>
      <div class="carousel-track" tabindex="0" aria-label="Projects">
        {% for project in site.data.projects %}
          {% include project-card.html project=project idx=forloop.index %}
        {% endfor %}
      </div>
      <div class="carousel-dots" role="group" aria-label="Choose a project"></div>
    </div>
  </section>

  <!-- SKILLS -->
  <section class="section" id="skills">
    <div class="section-label">// skills & tools</div>
    <div class="skills-grid">
      {% for group in site.data.skills %}
        {% include skill-group.html group=group %}
      {% endfor %}
    </div>
  </section>

  <!-- CONTACT -->
  <section class="section" id="contact">
    <div class="section-label">// contact</div>
    <div class="contact-row">
      {% if site.author.github %}
      <a class="contact-link" href="https://github.com/{{ site.author.github }}" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
        github
      </a>
      {% endif %}
      {% if site.author.linkedin %}
      <a class="contact-link" href="https://linkedin.com/in/{{ site.author.linkedin }}" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
        linkedin
      </a>
      {% endif %}
      {% if site.author.email %}
      <a class="contact-link" href="mailto:{{ site.author.email }}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
        email
      </a>
      {% endif %}
      {% if site.author.hackaday %}
      <a class="contact-link" href="https://hackaday.io/{{ site.author.hackaday }}" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
        hackaday
      </a>
      {% endif %}
    </div>
  </section>

</div>
