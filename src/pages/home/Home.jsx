import React from 'react'
import { Header } from '../../components/Header'
import { Link } from 'react-router-dom'

export const Home = () => {

  return (
    <>
      <Header />
      <section className="hero">
        <div className="containr hero-content">
          <h1>
            Tecnología que<br />
            <span className="highlight">impulsa</span> tu futuro
          </h1>
          <p>
            Descubre los últimos artículos tecnológicos de las mejores marcas.
            <br />
            Potencia tu productividad con Datech
          </p>
          <Link to='/products' className="btn-primary">Explorar productos »</Link>

          <div className="hero-stats">
            <div>
              <span className="stat-number">500+</span>
              <span className="stat-label">Productos</span>
            </div>
            <div>
              <span className="stat-number">20+</span>
              <span className="stat-label">Marcas</span>
            </div>
            <div>
              <span className="stat-number">24/7</span>
              <span className="stat-label">Soporte</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
