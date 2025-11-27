function loadPage(page) {
  const content = document.getElementById("content");
  content.innerHTML = ""; // Clear previous content

  let html = "";

  if (page === "home") {
    html = `
      <section class="fade">
        <h2>Welcome to My Portfolio</h2>
        <p>This is my portfolio — a space where I share who I am, what I build, and how I grow as a developer.</p>
      </section>
    `;
  }

  if (page === "about") {
    html = `
      <section class="fade">
        <h2>About Me</h2>
        <p>Hi! I’m Jaishree Gracey M. Dangoy. I love exploring and trying new things. I’m self-motivated and hardworking. I’m currently learning and aiming to be a full-stack developer. Curious minds are always growing!</p>
        <h3>Bio</h3>
        <p>I specialize at exploring and trying new things. I love coding, crafting, and skateboarding. I’m learning and growing every day because someday, I’ll be a successful full-stack developer.</p>
        <h3>Skills</h3>
        <p>Basic: HTML - CSS - C</p>
      </section>
    `;
  }

  if (page === "projects") {
    html = `
      <section class="fade">
        <h2>Projects</h2>
        <ul>
          <li><strong>Portfolio Website</strong> – Built with HTML, CSS, and JavaScript</li>
          <li><strong>To-Do List App</strong> – A simple task manager using local storage</li>
          <li><strong>Weather Dashboard</strong> – Fetches live weather data using APIs</li>
        </ul>
      </section>
    `;
  }

  if (page === "contact") {
    html = `
      <section class="fade">
        <h2>Contact Me</h2>
        <p>Email: <a href="mailto:jaishree@example.com">jaishree@example.com</a></p>
        <p>LinkedIn: <a href="https://linkedin.com/in/jaishree" target="_blank">linkedin.com/in/jaishree</a></p>
        <p>GitHub: <a href="https://github.com/jaishree" target="_blank">github.com/jaishree</a></p>
      </section>
    `;
  }

  content.innerHTML = html;
}
