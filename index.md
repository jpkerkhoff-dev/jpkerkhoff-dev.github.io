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
      <div class="approach-item">
        <div class="approach-num">01</div>
        <h3>Rules live on the server</h3>
        <p>The client sends choices and the API returns results. Business logic sits in plain classes with no database access, so it is easy to read and easy to test.</p>
      </div>
      <div class="approach-item">
        <div class="approach-num">02</div>
        <h3>Data you can trust later</h3>
        <p>Records that matter, such as a sent quote, are frozen when they are created. Changing the catalog tomorrow never rewrites what a customer saw yesterday.</p>
      </div>
      <div class="approach-item">
        <div class="approach-num">03</div>
        <h3>Secure by default</h3>
        <p>Every endpoint requires login unless explicitly opened, and a test fails if that list changes. Lockout, rate limiting, token revocation and CSP come standard.</p>
      </div>
      <div class="approach-item">
        <div class="approach-num">04</div>
        <h3>Ship it as one piece</h3>
        <p>One Docker image, CI on every push, and schema migrations that are reviewed against a separate database branch before they ever reach production.</p>
      </div>
    </div>
  </section>

  <!-- PROJECTS -->
  <section class="section" id="projects">
    <div class="section-label">// projects</div>
    <div class="projects-grid">
      {% for project in site.data.projects %}
        {% include project-card.html project=project %}
      {% endfor %}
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
