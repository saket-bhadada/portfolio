import React from 'react'

export default function About() {
  return (
    <section className="breif-intro">
      <div className="card mb-3" style={{ border: 0 }}>
        <div className="row g-0 intro">
          <div className="col-md-3">
            <img src="/git_saket/download1.jpeg" className="img-fluid rounded-start about_me" alt="about_me" style={{ height: '100%', objectFit: 'cover' }} />
          </div>
          <div className="col-md-9" style={{ backgroundColor: '#BBA7C6' }}>
            <div className="card-body container">
              <h1 className="card-title">about me</h1>
              <div className="card-text">Hi, I am Saket. I am a passionate and curious learner with a strong
                foundation in Machine Learning and Web Designing. I enjoy building intelligent systems that
                solve real-world problems and designing responsive, user-friendly websites that offer a
                seamless experience. With a blend of technical knowledge and creativity, I strive to create
                solutions that are both functional and visually appealing. I’m always looking to learn new
                tools and technologies to expand my skill set and contribute meaningfully to impactful
                projects.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
