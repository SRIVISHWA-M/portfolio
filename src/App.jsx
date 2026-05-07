import React from 'react'
import './Resume.css'
import profilePic from './assets/profile_pic.png'

function App() {
  return (
    <div className="resume-container">
      {/* Header Section */}
      <div className="header-section">
        <div className="profile-pic-container">
          <svg className="paperclip" viewBox="0 0 30 60" fill="none" stroke="#888" strokeWidth="2">
            <path d="M10,45 L10,15 C10,5 25,5 25,15 L25,40 C25,50 5,50 5,40 L5,20" />
          </svg>
          <img src={profilePic} alt="Nohshin Ifthekhar" className="profile-pic" />
        </div>
        <div className="header-info">
          <h1 className="name-title">Nohshin Ifthekhar</h1>
          <p className="tagline">
            I craft engaging digital experiences through UI/UX design, web development, and video editing, blending creativity with functionality.
          </p>
          <div className="info-grid">
            <div className="info-item"><strong>DOB</strong> 28.01.1999</div>
            <div className="info-item"><strong>LOC</strong> Savar</div>
            <div className="info-item">
              <span className="icon" style={{marginRight: '8px'}}>📞</span> +8801 648 905802
            </div>
            <div className="info-item">
              <span className="icon" style={{marginRight: '8px'}}>✉️</span> n2fahim@gmail.com
            </div>
            <div className="info-item" style={{gridColumn: 'span 2'}}>
              <span className="icon" style={{marginRight: '8px'}}>🔗</span> behance.net/nohshinifthekh
            </div>
            <div className="info-item" style={{gridColumn: 'span 2'}}>
              <strong>LANG</strong> Bangla, Hindi, English
            </div>
            
            <div className="qr-code">
              <svg viewBox="0 0 100 100" fill="#333">
                <path d="M0 0h40v40H0zm10 10v20h20V10zm50-10h40v40H60zm10 10v20h20V10zM0 60h40v40H0zm10 10v20h20V70zm50 0h10v10H60zm20 0h10v10H80zm-10 10h10v10H70zm20 0h10v10H90zm-20 10h10v10H70zm20 0h10v10H90z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="main-content">
        <div className="left-column">
          <section>
            <h2 className="highlight-heading">Work Experiences</h2>
            <div className="work-item">
              <div className="work-header">
                <span>TechyPark Technologies, Inc.</span>
                <span>2021 - Present</span>
              </div>
              <div className="work-role">UI/UX Architect</div>
              <ul className="work-list">
                <li>Designed and developed websites for high-profile clients.</li>
                <li>Created portfolio sites for renowned authors.</li>
                <li>Led UI/UX strategies for various digital platforms, enhancing user engagement and conversions.</li>
                <li>Handling video & audio editing, logo & thumbnail graphics, and website maintenance at podcast.hiddeninvesting.com.</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="highlight-heading">Area of Expertise</h2>
            <div className="sticky-note">
              <div className="sticky-text">
                <div style={{fontWeight: 'bold', fontSize: '1.2rem', marginBottom: '15px'}}>
                  Creative <span style={{border: '1px solid #4a401c', padding: '0 6px', borderRadius: '4px'}}>UI</span> Design
                </div>
                <div>Innovative Visual Design</div>
                <div style={{marginTop: '8px'}}>Visionary Video Editing</div>
              </div>
            </div>
          </section>

          <section style={{marginTop: '50px'}}>
            <h2 className="highlight-heading">Education</h2>
            <div className="education-item">
              <span className="education-school">Islamia Bohumukhi High School</span>
              <span className="education-info">SSC- 2014</span>
            </div>
            <div className="education-item">
              <span className="education-school">Parbatipur Degree College</span>
              <span className="education-info">HSC- 2016</span>
            </div>
            <div className="education-item">
              <span className="education-school">State University of Bangladesh</span>
              <span className="education-info">B.Sc in CSE</span>
            </div>
            <p style={{fontSize: '0.8rem', color: '#777', textAlign: 'right', marginTop: '-5px'}}>(Dropped out in 9th semester)</p>
          </section>
        </div>

        <div className="right-column">
          <section>
            <h2 className="highlight-heading">Key Competencies</h2>
            <div className="competency-grid">
              <IconItem label="Wordpress" color="#21759b" letter="W" />
              <IconItem label="Divi" color="#8b20bb" letter="D" />
              <IconItem label="Elementor" color="#d63384" letter="E" />
              <IconItem label="Salient" color="#555" letter="S" />
              <IconItem label="Premiere pro" color="#2d004d" letter="Pr" />
              <IconItem label="Audition" color="#00005c" letter="Au" />
              <IconItem label="Davinci" color="#333" letter="Da" />
              <IconItem label="Capcut (pc)" color="#000" letter="C" />
              <IconItem label="Figma" color="#a259ff" letter="F" />
              <IconItem label="Canva" color="#00c4cc" letter="Ca" />
              <IconItem label="Photopea" color="#1db954" letter="P" />
              <IconItem label="Dora" color="#000" letter="D" />
            </div>
          </section>

          <section style={{marginTop: '40px'}}>
            <h2 className="highlight-heading">Portfolio</h2>
            <div style={{fontSize: '1rem', fontWeight: '700', marginBottom: '15px', color: '#444'}}>UI/UX Design & Web Development</div>
            <p style={{fontSize: '0.9rem', margin: '5px 0', fontWeight: '500'}}>Designed websites for high-profile clients:</p>
            <ul className="portfolio-list">
              <li>beverlyhillspublishing.com</li>
              <li>cuwealthnext.com</li>
              <li>keepmore.com</li>
              <li>foodpaper.co.uk</li>
              <li>linwoodraker.co.uk</li>
            </ul>
            
            <p style={{fontSize: '0.9rem', margin: '20px 0 8px', fontWeight: '500'}}>Created portfolio websites:</p>
            <ul className="portfolio-list">
              <li>andreaalbright.com</li>
              <li>puremuir.com</li>
              <li>mosiurimraan.com</li>
            </ul>

            <p style={{fontSize: '0.9rem', margin: '20px 0 8px', fontWeight: '500'}}>Podcast Production & Video Editing:</p>
            <ul className="portfolio-list">
              <li>podcast.hiddeninvesting.com</li>
            </ul>
            <p style={{fontSize: '0.85rem', color: '#555', marginTop: '15px', lineHeight: '1.5'}}>
              Responsible for video and audio editing to ensure professional-quality episodes, designing logos, thumbnails, and graphics, as well as managing the podcast website.
            </p>
          </section>

          <section style={{marginTop: '40px'}}>
            <h2 className="highlight-heading">References</h2>
            <div className="references-grid">
              <div className="ref-item">
                <div className="ref-name">Mosiur R Imraan</div>
                <div className="ref-title">CEO, TechyPark Technologies</div>
                <div className="ref-contact">Tel: +880 1757 661247</div>
                <div className="ref-contact">Email: mosiur@techypark.com</div>
              </div>
              <div className="ref-item">
                <div className="ref-name">Aminul Islam Alvi</div>
                <div className="ref-title">Senior Software Engineer, Quantenwerft.</div>
                <div className="ref-contact">Tel: +880 1829 401685</div>
                <div className="ref-contact">Email: alvi@techypark.com</div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Hand-drawn side note */}
      <div className="side-note">
        Please don't hesitate to contact me if this resume doesn't clarify enough.
      </div>
      <div className="arrow-svg">
        <svg viewBox="0 0 50 100" fill="none" stroke="#006666" strokeWidth="2.5">
          <path d="M10,10 Q45,50 10,95 M10,95 L3,82 M10,95 L22,88" />
        </svg>
      </div>
      <div className="footer-link">
        nohshin.techypark.com
      </div>
    </div>
  )
}

function IconItem({label, color, letter}) {
  return (
    <div className="icon-item">
      <div className="icon-circle" style={{backgroundColor: color}}>
        {letter}
      </div>
      <span>{label}</span>
    </div>
  )
}

export default App
