function DataArea() {
  return (
    <main>
      {/* Profile Section */}
      <section id="profile">
        <h2>About Me</h2>
        <p>Sreeram Sumod Nair</p>
        <p>U2408079</p>
        <p>I am an AI and Data Science Btech student from RSET</p>
      </section>

      {/* Education Section */}
      <section id="education">
        <h2>Education</h2>
        <table>
          <thead>
            <tr>
              <th>Degree</th>
              <th>Institution</th>
              <th>Year</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>B.Tech, AI & Data Science</td>
              <td>RSET</td>
              <td>2024 - 2028</td>
            </tr>
            <tr>
              <td>Higher Secondary</td>
              <td>Gulf Indian School</td>
              <td>2022 - 2024</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Projects Section */}
      <section id="projects">
        <h2>Projects</h2>
        <div className="project-list">
          <article>
            <h3>Project One</h3>
            <p>Portfolio website built with React and Vite, styled using Flexbox and responsive design.</p>
          </article>
          <article>
            <h3>Project Two</h3>
            <p>Not decided yet.</p>
          </article>
        </div>
      </section>

      {/* Multimedia Section */}
      <section id="media">
        <h2>Media</h2>
        <iframe
          title="Intro video"
          allowFullScreen
        ></iframe>
      </section>

      {/* Contact Section */}
      <section id="contact">
        <h2>Contact Me</h2>
        <form>
          <label htmlFor="name">Name</label>
          <input type="text" id="name" name="name" placeholder="Your name" />

          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" placeholder="Your email" />

          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="4" placeholder="Your message"></textarea>

          <button type="submit">Send</button>
        </form>
      </section>
    </main>
  )
}

export default DataArea