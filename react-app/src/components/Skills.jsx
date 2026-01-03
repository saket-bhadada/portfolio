import React from 'react'

export default function Skills() {
  return (
    <section className="Skills">
      <div className="container px-4 py-5 skill-info" id="icon-grid">
        <h2 className="pb-2 border-bottom">Skills</h2>
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-2 row-cols-lg-4 g-4 py-5 skill">
          <div className="col d-flex align-items-start">
            <div className="card-box">
              <h3 className="fw-bold mb-0 fs-4" style={{ color: '#F8F5F2' }}>data structure and algorithms</h3>
              <ul>
                <li>C++</li>
                <li>C</li>
                <li>python</li>
              </ul>
            </div>
          </div>
          <div className="col d-flex align-items-start">
            <div className="card-box">
              <h3 className="fw-bold mb-0 fs-4" style={{ color: '#F8F5F2' }}>machine learning</h3>
              <ul>
                <li>python(library:)</li>
                <li>R</li>
              </ul>
            </div>
          </div>
          <div className="col d-flex align-items-start">
            <div className="card-box">
              <h3 className="fw-bold mb-0 fs-4" style={{ color: '#F8F5F2' }}>Front-end web devlopment</h3>
              <ul>
                <li>HTML</li>
                <li>CSS</li>
                <li>JS</li>
                <li>REACT</li>
              </ul>
            </div>
          </div>
          <div className="col d-flex align-items-start">
            <div className="card-box">
              <h3 className="fw-bold mb-0 fs-4" style={{ color: '#F8F5F2' }}>back-end web devlopment</h3>
              <ul>
                <li>Express</li>
                <li>Node</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
