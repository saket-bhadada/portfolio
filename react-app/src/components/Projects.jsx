import React from 'react'

export default function Projects() {
  return (
    <section className="projects">
      <div className="container px-4 py-5" id="hanging-icons">
        <h2 className="pb-2 border-bottom">Projects</h2>
        <div className="row g-4 py-5 row-cols-1 row-cols-lg-3">
          <div className="col d-flex align-items-start proj">
            <div>
              <h3 className="fs-2 text-body-emphasis">Drum kit</h3>
              <p>The sound of whole drum on your key board</p>
              <a href="https://drum-kit-5jvu.vercel.app/" className="btn btn-primary">drum-kit</a>
            </div>
          </div>
          <div className="col d-flex align-items-start proj">
            <div>
              <h3 className="fs-2 text-body-emphasis">Featured title</h3>
              <p>Paragraph of text beneath the heading to explain the heading. We'll add onto it with another
                sentence and probably just keep going until we run out of words.</p>
              <a href="#" className="btn btn-primary">Primary button</a>
            </div>
          </div>
          <div className="col d-flex align-items-start proj">
            <div>
              <h3 className="fs-2 text-body-emphasis">Featured title</h3>
              <p>Paragraph of text beneath the heading to explain the heading. We'll add onto it with another
                sentence and probably just keep going until we run out of words.</p>
              <a href="#" className="btn btn-primary">Primary button</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
