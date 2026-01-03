import React from 'react'

export default function Header() {
  return (
    <section className="profile">
      <div className="card text-bg-dark">
        <img src="/git_saket/live-banner.webp" className="portfolio" alt="portfolio" />
        <div className="card-img-overlay">
          <img src="/git_saket/practice.jpeg" className="center-title my-photo" alt="my photo" />
          <h1 className="card-title center-title" style={{ fontFamily: 'lato' }}>Saket Bhadada</h1>
          <div className="center-title-paragraph" style={{ fontFamily: 'sans-serif', color: '#BBA7C6' }}>
            <p><span>B.Tech in Computer Science and Bussiness System</span></p>
            <p><span>developer since 2024</span></p>
          </div>
        </div>
      </div>
    </section>
  )
}
