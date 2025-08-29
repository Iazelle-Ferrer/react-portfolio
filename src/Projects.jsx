import { useState } from 'react'
import './App.css'

export default function Projects() {
    const [bgClass, setBgClass] = useState("bg-image");
  return (
    <>
      <div className={`my-space ${bgClass}`}></div>
      
      {/*Projects*/}
        <div className="my-section">
            <div className="container">
                <div className="container my-panel" style={{minHeight:'40vh'}} id="targetProject">
                    <h2>PROJECTS</h2>
                    <div className="row my-projects">
                        <div className="col-12 col-md-4 d-flex justify-content-center" style={{paddingBottom: '5%'}}>
                            {/*Card 1*/}
                            <div className="card" style={{width: '19rem'}}>
                                <img src="/videos/Animation.gif" className="card-img-top" alt="..."/>
                                <div className="card-body">
                                    <h5 className="card-title" type="button" onClick={()=>setBgClass("bg-image bg-asset")}>The Last Vegetable: Assets</h5>
                                    <p>Prin2D Graded Works containing the Idle, Walk, and Run animation.</p>
                                    <div style={{textAlign: "left"}}>
                                        <button className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#modalAssets">More details</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-md-4 d-flex justify-content-center" style={{paddingBottom: '5%'}}>
                            {/*Card 2*/}
                            <div className="card" style={{width: '19rem'}}>
                                <img src="/pictures/TheLastVegetable_Game.png" className="card-img-top" alt="..."/>
                                <div className="card-body">
                                    <h5 className="card-title" type="button" onClick={()=>setBgClass("bg-image bg-game")}>The Last Vegetable: Game</h5>
                                    <p>Intgdev Finals; a game where you play as Brolie to save your sister.</p>
                                    <div style={{textAlign: "left"}}>
                                        <button className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#modalGame">More details</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-md-4 d-flex justify-content-center" style={{paddingBottom: '5%'}}>
                            {/*Card 3*/}
                            <div className="card" style={{width: '19rem'}}>
                                <img src="/pictures/TheLastVegetable_Trailer.gif" className="card-img-top" alt="..."/>
                                <div className="card-body">
                                    <h5 className="card-title" type="button" onClick={()=>setBgClass("bg-image bg-animatic")}>The Last Vegetable: Animatic</h5>
                                    <p>Prin2D Finals that acts as the game trailer for The Last Vegetable.</p>
                                    <div style={{textAlign: "left"}}>
                                        <button className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#modalAnimatic">More details</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    {/*Modal1*/}
        <div className="modal fade" id="modalAssets" tabIndex={-1} aria-labelledby="modalAssetsLabel" aria-hidden="true">
            <div className="modal-dialog modal-dialog-scrollable">
                <div className="modal-content">
                    <div className="modal-header">
                        <h1 className="modal-title fs-5" id="modalAssetsLabel">The Last Vegetable: Assets</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div className="modal-body" style={{overflowX: 'hidden'}}>
                        <p>Prin2D Graded Works containing the Idle, Walk, and Run animation.</p>
                        <img src="/videos/Animation.gif" height="100%" width="100%"/>
                        <img src="/videos/Animation2.gif" height="100%" width="100%"/>
                        <img src="/videos/Animation3.gif" height="100%" width="100%"/>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    </div>
                </div>
            </div>
        </div>
    
    {/*Modal2*/}
        <div className="modal fade" id="modalGame" tabIndex={-1} aria-labelledby="modalGameLabel" aria-hidden="true">
            <div className="modal-dialog modal-dialog-scrollable">
                <div className="modal-content">
                    <div className="modal-header">
                        <h1 className="modal-title fs-5" id="modalGameLabel">The Last Vegetable: Game</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div className="modal-body" style={{overflowX: 'hidden', textAlign: 'left'}}>
                        <p>Intgdev Finals; a game where you play as Brolie to save your sister.</p>
                        <p>The Last Vegetable is a game created by the following:</p>
                        <ul style={{color: 'rgb(193, 164, 127)'}}>
                            <li>Clark Aloysius De Leon - Group Leader, Developer, Sounds</li>
                            <li>Juan Antonio Miguel Paña - Main Developer, Compiler</li>
                            <li>Lian Ji Mulle - Developer, Enemy Code</li>
                            <li>Earl Nasch Resurreccion - Level Designer</li>
                            <li>Jonathan Andre Bonus - Level Designer</li>
                            <li style={{fontWeight: 'bold'}}>Iazelle Leiana Ferrer - Asset Maker, Character Designer, Debugger</li>
                        </ul>
                        <a href="https://thelastvegetable.netlify.app/" target="_blank">The Last Vegetable: Game</a>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    </div>
                </div>
            </div>
        </div>

    {/*Modal3*/}
        <div className="modal fade" id="modalAnimatic" tabIndex={-1} aria-labelledby="modalAnimaticLabel" aria-hidden="true">
            <div className="modal-dialog modal-dialog-scrollable">
                <div className="modal-content">
                    <div className="modal-header">
                        <h1 className="modal-title fs-5" id="modalAnimaticLabel">The Last Vegetable: Animatic</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div className="modal-body" style={{overflowX: 'hidden'}}>
                        <p>Prin2D Finals that acts as the game trailer for The Last Vegetable.</p>
                        <video controls style={{width: '100%', height: '100%'}}>
                            <source src="/videos/TheLastVegetable_animatic_trailer.mov"/>
                        </video>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    </div>
                </div>
            </div>
        </div>

        <div className={`my-space ${bgClass}`}></div>
    </>
  );
}