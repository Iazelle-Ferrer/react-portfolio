import { useState } from 'react'
import './App.css'

export default function AboutMe() {
  return (
    <>
      <div className="my-space" />
      
      {/*About Me*/}
      <div className="my-section">
            <div className="container">
                <div className="container my-panel" style={{minHeight:'40vh'}} id="targetAbout">
                    <h2>ABOUT ME</h2>
                    <div className="row">
                        <div style={{textAlign:'center'}}>
                            <h4 style={{fontFamily: 'arial narrow bold', fontStyle: 'italic', fontWeight: 'bold'}}>Greetings! I am Iazelle Leiana R. Ferrer.</h4>
                            <br/>
                            <div className="row">
                                <div className="col-sm-8">
                                    <br/>
                                    <ul style={{textAlign: 'left'}}>
                                        <li>Currently studying BS in Entertainment and Multimedia Computing in De La Salle Lipa</li>
                                        <li>Hobbies: Gaming, Video Editing, Sound Design, Doodling</li>
                                    </ul>
                                    <br/>
                                    <h2 style={{textAlign: 'left', paddingLeft: '1%', fontSize: 'large', borderStyle: 'solid'}}>Expertise</h2>
                                    <ul style={{textAlign: 'left', borderStyle: 'dashed'}}>
                                        <li>Knows basic HTML, CSS, and C++</li>
                                        <li>Game Development: Unity, Construct 2</li>
                                        <li>Animation: 2D, 3D</li>
                                    </ul>
                                </div>
                                <div className="col-sm-4" style={{paddingLeft: '5%', paddingRight: '5%'}}>
                                    <img src="/pictures/Ferrer_Iazelle_Leiana_2x2.png" className="img-fluid" height="250px" width="250px" style={{boxShadow: '5px 5px 5px 5px rgba(0, 0, 0, 0.5)', borderRadius: '25px'}}/>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className="my-space" />
    </>
  );
}
