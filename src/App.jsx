import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import logo from './assets/logo.png';
import './App.css';

function App() {
  return (
    <div className='gradiente'>
      <div className="container py-5">
          <div className="row">
              <div className="col-sm-12 col-md-8 col-lg-8 col-xl-8"><h1>ZUBIRI MANTEO</h1></div>
              <div className="col-sm-12 col-md-4 col-lg-4 col-xl-4">
                  <a className="navbar-brand" href="#" id="logo" style={{ backgroundImage: `url(${logo})` }}></a>
              </div>                      
          </div>        
          <div className="row">
                <nav className="navbar navbar-expand-lg transparente ">
                  <div className="container-fluid ">                    
                      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                      </button>
                    <div className="collapse navbar-collapse" id="navbarNav" >
                      <ul className="navbar-nav me-auto mb-2 mb-lg-0">

                        <li className="nav-item">
                          <a className="nav-link" href="#">Inicio</a>
                        </li>

                        <li className="nav-item">
                          <a className="nav-link" href="#">Quienes</a>
                        </li>

                        <li className="nav-item">
                          <a className="nav-link" href="#">Cursos</a>
                        </li>

                        <li className="nav-item">
                          <a className="nav-link" href="#">Situación</a>
                        </li>

                        <li className="nav-item">
                          <a className="nav-link" href="#">Contacto</a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </nav>
          </div>
          <div className="row">
              <div className="col-sm-12 col-md-6 col-lg-6 col-xl-6">
                  <form>
                      <div className="mb-3">
                          <label for="exampleFormControlInput1" className="form-label">Nombre y apellidos</label>
                          <input type="email" className="form-control" id="exampleFormControlInput1" placeholder="Nombre"/>
                        </div>
                        <div className="mb-3">
                          <label for="myTextarea" className="form-label">Déjanos tu comentario</label>
                          <textarea className="form-control" id="myTextarea" rows="8"></textarea>
                        </div>
                        <div className="d-grid gap-2">
                          <button className="btn misBotones" type="button">Enviar</button>
                          <button className="btn misBotones" type="button">Limpiar</button>
                        </div>
                  </form>
              </div>
              <div className="col-sm-12 col-md-6 col-lg-6 col-xl-6 px-4">
                  <h2>Contacta con nosotros</h2>
                  <p className="comentarios">Lorem ipsum anim excepteur laborum reprehenderit exercitation enim amet minim dolore incididunt est qui nulla veniam consectetur occaecat consectetur labore anim ullamco irure commodo eu esse reprehenderit elit amet deserunt et voluptate tempor cillum fugiat labore voluptate culpa eu aliquip.
                      Lorem ipsum anim excepteur laborum reprehenderit exercitation enim amet minim dolore incididunt est qui nulla veniam consectetur occaecat consectetur labore anim ullamco irure commodo eu esse reprehenderit elit amet deserunt et voluptate tempor cillum fugiat labore voluptate culpa eu aliquip.                   
                      Lorem ipsum anim excepteur laborum reprehenderit exercitation enim amet minim dolore incididunt est qui nulla veniam consectetur occaecat consectetur labore anim ullamco irure commodo eu esse reprehenderit elit amet deserunt et voluptate tempor cillum fugiat labore voluptate culpa eu aliquip.
                  </p>
              </div>
          </div>
          <footer>
              <div className="row my-5">
                  <p>ZUBIRI MANTEO</p>
              </div>
          </footer>
      </div>
    </div>
) ;
}

export default App
