import React from 'react'

export default function Footer() {
  return (
    <section>
      <footer>
        <div className="container footer">
          <p className="contact_info">Contact info</p>
          <div className="contact_info contact"><a href="mailto:saketbhadada@gmail.com" className="contact_mail contact btn btn-outline " style={{ color: '#BBA7C6', fontSize: '1.5rem' }}><img src="/git_saket/envelope.svg" alt="email" /> saketbhadada@gmail.com</a></div>
          <div className="contact_info contact "><a href="+91xxxxxxxxx" className="btn btn-outline" style={{ color: '#BBA7C6', fontSize: '1.5rem' }}><img src="/git_saket/telephone.svg" alt="phone-number" />+91xxxxxxxxx</a></div>
          <div className="contact_info contact "><a href="https://github.com/saket-bhadada" className="btn btn-outline" style={{ color: '#BBA7C6', fontSize: '1.5rem' }}><img src="/git_saket/github.svg" alt="github" /> github account</a></div>
          <div className="contact_info contact "><a href="https://www.linkedin.com/in/saket-bhadada-11aa22331/" className="btn btn-outline" style={{ color: '#BBA7C6', fontSize: '1.5rem' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-linkedin" viewBox="0 0 16 16">
              <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 
                        1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 
                        1.358-.554 1.358-1.248-.015-.71-.52-1.247-1.341-1.247-.822 0-1.357.537-1.357 1.247 0 
                        .694.52 1.248 1.327 1.248h.013zm4.908 8.212V9.359c0-.216.016-.432.08-.586.175-.432.572-.88 
                        1.24-.88.874 0 1.223.664 1.223 1.637v3.864h2.401V9.28c0-2.22-1.184-3.252-2.764-3.252-1.274 
                        0-1.845.7-2.165 1.193h.03V6.169h-2.4c.03.7 0 7.225 0 7.225h2.4z" />
            </svg>
            linkdin account</a>
          </div>
        </div>
      </footer>
    </section>
  )
}
