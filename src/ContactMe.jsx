import { useState } from 'react'
import './App.css'

export default function ContactMe() {
  return (
    <>
      <div className="my-space" />
      
      {/*Contact Me*/}
        <div className="my-section">
            <div className="container">
                <div className="container my-panel" style={{height:'40vh'}} id="targetContact">
                    <h2>CONTACT ME</h2>
                    <br/>
                    <div className="row">
                        <div className="col">
                            <form className="row g-3">
                                <div className="mb-3 row">
                                    <label for="exampleFormControlInput2" className="col-sm-2 col-form-label" style={{fontWeight: 'bold', textAlign: 'left'}}>Name</label>
                                    <div className="col-sm-10">
                                        <input type="text" className="form-control" id="exampleFormControlInput2" required/>
                                    </div>
                                </div>
                                <div className="mb-3 row">
                                    <label for="exampleFormControlInput1" className="col-sm-2 col-form-label" style={{fontWeight: 'bold', textAlign: 'left'}}>Email address</label>
                                    <div className="col-sm-10">
                                        <input type="email" className="form-control" id="exampleFormControlInput1" placeholder="name@example.com" required/>
                                    </div>
                                </div>
                                <div className="mb-3 row">
                                    <label for="exampleFormControlTextarea1" className="col-sm-2 col-form-label" style={{fontWeight: 'bold', textAlign: 'left'}}>Message</label>
                                    <div className="col-sm-10">
                                        <textarea className="form-control" id="exampleFormControlTextarea1" rows="3"></textarea>
                                    </div>
                                </div>
                                <div className="col-12 d-flex">
                                    <button type="submit" className="btn btn-primary mb-3" style={{marginLeft: 'auto', marginRight: '5%'}}>Submit</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            
        </div>

        <div className="my-space d-flex justify-content-center"><a href="#" className="btn btn-primary" style={{fontWeight: 'bold', fontSize: 'larger'}}>^ GO TO TOP ^</a></div>
    </>
  );
}
