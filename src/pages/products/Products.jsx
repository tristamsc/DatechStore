import React, { useEffect, useState } from 'react'
import { Header } from '../../components/Header'
import './products.css'
import { useCart } from '../../context/CartContext';


//IMPORTACIONES DE IMAGENES
//--LAPTOPS
import laptop1 from '../../assets/products/laptops/asus-vivobook.png'
import laptop2 from '../../assets/products/laptops/dell-laptop-silver-modern.jpg'
import laptop3 from '../../assets/products/laptops/hp-victus.jpg'
import laptop4 from '../../assets/products/laptops/lenovo-ideapad-slim.jpg'
import laptop5 from '../../assets/products/laptops/macbook-air-m4.webp'
import laptop6 from '../../assets/products/laptops/macbook-pro-laptop-silver.jpg'
import laptop7 from '../../assets/products/laptops/modern-gaming-laptop-with-rgb-lighting-on-dark-bac.jpg'

//--TECLADOS
import teclado1 from '../../assets/products/teclados/apex-pro.avif'
import teclado2 from '../../assets/products/teclados/corsair-k100.jpg'
import teclado3 from '../../assets/products/teclados/keychron-v5-max.jpg'
import teclado4 from '../../assets/products/teclados/logitech-ergo.jpeg'
import teclado5 from '../../assets/products/teclados/logitech-g915.jpg'
import teclado6 from '../../assets/products/teclados/mechanical-gaming-keyboard-rgb.jpg'
import teclado7 from '../../assets/products/teclados/razer-huntsman.webp'

//--RATONES
import raton1 from '../../assets/products/ratones/ergonomic-mouse-black.jpg'
import raton2 from '../../assets/products/ratones/logitech-g305.jpg'
import raton3 from '../../assets/products/ratones/logitech-gpro.webp'
import raton4 from '../../assets/products/ratones/logitech-mx-master.webp'
import raton5 from '../../assets/products/ratones/raze-deathadder.jpg'
import raton6 from '../../assets/products/ratones/razer-basilik.jpg'
import raton7 from '../../assets/products/ratones/steelseries-aerox.webp'

//--AURICULARES
import auricular1 from '../../assets/products/auriculares/airpods-pro.webp'
import auricular2 from '../../assets/products/auriculares/bose-quietcomfort.webp'
import auricular3 from '../../assets/products/auriculares/gpro-lightspeed.jpg'
import auricular4 from '../../assets/products/auriculares/jbl-tune-510bt.webp'
import auricular5 from '../../assets/products/auriculares/premium-headphones-black.jpg'
import auricular6 from '../../assets/products/auriculares/sennheiser-momentum.avif'
import auricular7 from '../../assets/products/auriculares/sony-1000xm5.webp'

//--MONITORES
import monitor1 from '../../assets/products/monitores/aoc-q27g4xf.webp'
import monitor2 from '../../assets/products/monitores/asus-rog-swift.webp'
import monitor3 from '../../assets/products/monitores/dell-s2722qc.jpg'
import monitor4 from '../../assets/products/monitores/dell-s3425dw.webp'
import monitor5 from '../../assets/products/monitores/gaming-monitor-curved-screen.jpg'
import monitor6 from '../../assets/products/monitores/gigabyte-m32u.webp'
import monitor7 from '../../assets/products/monitores/odyssey-neo-g7.webp'
import Footer from '../../components/Footer'



export const Products = () => {
  
  

  let products = [
    //---LAPTOPS-------------------------------------------------------------------------------------
    {
      id: 10,
      name: 'Laptop Gamer ASUS ROG Strix G15',
      disc: 0.12,
      originalPrice: 1700,
      category: 'Laptops',
      image: laptop1,
      inStock: true,
      specs: ["M3 Max", "32GB RAM", "1TB SSD"],
    },
    {
      id: 20,
      name: 'Laptop Gamer ASUS ROG Strix G15',
      disc: 0.12,
      originalPrice: 1700,
      category: 'Laptops',
      image: laptop2,
      inStock: true,
      specs: ["M3 Max", "32GB RAM", "1TB SSD"],
    },
    {
      id: 9,
      name: 'Laptop Gamer ASUS ROG Strix G15',
      disc: 0.12,
      originalPrice: 1700,
      category: 'Laptops',
      image: laptop3,
      inStock: true,
      specs: ["M3 Max", "32GB RAM", "1TB SSD"],
    },
    {
      id: 1,
      name: 'MacBook Air M4',
      disc: 0.12,
      originalPrice: 1700,
      category: 'Laptops',
      image: laptop4,
      inStock: true,
      specs: ["M4", "Ligero", "+batería"],
    },
    {
      id: 6,
      name: 'HP Victus 15',
      disc: 0.12,
      originalPrice: 1700,
      category: 'Laptops',
      image: laptop5,
      inStock: true,
      specs: ["Gamer", "15", "Potente"],
    },
    {
      id: 4,
      name: 'Lenovo IdeaPad Slim 3',
      disc: 0.12,
      originalPrice: 1700,
      category: 'Laptops',
      image: laptop6,
      inStock: true,
      specs: ["Delgado", "32GB RAM", "1TB SSD"],
    },
    {
      id: 8,
      name: 'Asus Vivobook S 14',
      disc: 0.12,
      originalPrice: 1700,
      category: 'Laptops',
      image: laptop7,
      inStock: true,
      specs: ["OLED", "Core Ultra 7", "+batería"],
    },
    //--TECLADOS--------------------------------------------------------------------------------------

    {
      id: 7,
      name: 'Logitech G915 TKL',
      disc: 0.12,
      originalPrice: 119,
      category: 'Teclados',
      image: teclado1,
      inStock: true,
      specs: ["Inalámbrico", "Mecanicos"],
    },
    {
      id: 32,
      name: 'Corsair K100 RGB',
      disc: 0.12,
      originalPrice: 200,
      category: 'Teclados',
      image: teclado2,
      inStock: true,
      specs: ["Óptico", "4000Hz", "Aluminio"],
    },
    {
      id: 35,
      name: 'SteelSeries Apex Pro',
      disc: 0.12,
      originalPrice: 200,
      category: 'Teclados',
      image: teclado3,
      inStock: true,
      specs: ["RGB", "+Durabilidad"],
    },
    {
      id: 19,
      name: 'Razer Huntsman V2',
      disc: 0.12,
      originalPrice: 180,
      category: 'Teclados',
      image: teclado4,
      inStock: true,
      specs: ["8000Hz"],
    },
    {
      id: 30,
      name: 'Logitech Ergo K860',
      disc: 0.12,
      originalPrice: 130,
      category: 'Teclados',
      image: teclado5,
      inStock: true,
      specs: ["Ergonómico", "Accesible"],
    },
    {
      id: 2,
      name: 'Redragon Kumara K552',
      disc: 0.12,
      originalPrice: 368,
      category: 'Teclados',
      image: teclado6,
      inStock: true,
      specs: ["Triple conexión"],
    },
    {
      id: 21,
      name: 'Keychron V5 Max',
      disc: 0.12,
      originalPrice: 90,
      category: 'Teclados',
      image: teclado7,
      inStock: true,
      specs: ["Accesible", "Rápido"],
    },
    //--RATONES--------------------------------------------------------------------------------------
    {
      id: 22,
      name: 'Logitech G Pro X Superlight',
      disc: 0.12,
      originalPrice: 160,
      category: 'Ratones',
      image: raton1,
      inStock: true,
      specs: ["Accesible", "Rápido"],
    },
    {
      id: 18,
      name: 'Razer DeathAdder V3 Pro',
      disc: 0.12,
      originalPrice: 170,
      category: 'Ratones',
      image: raton2,
      inStock: true,
      specs: ["Accesible", "Rápido"],
    },
    {
      id: 24,
      name: 'Logitech MX Master 3S',
      disc: 0.12,
      originalPrice: 120,
      category: 'Ratones',
      image: raton3,
      inStock: true,
      specs: ["Accesible", "Rápido"],
    },
    {
      id: 11,
      name: 'SteelSeries Aerox 5 Wireless',
      disc: 0.12,
      originalPrice: 130,
      category: 'Ratones',
      image: raton4,
      inStock: true,
      specs: ["Accesible", "Rápido"],
    },
    {
      id: 3,
      name: 'Razer Basilisk V3 Pro',
      disc: 0.12,
      originalPrice: 160,
      category: 'Ratones',
      image: raton5,
      inStock: true,
      specs: ["Accesible", "Rápido"],
    },
    {
      id: 5,
      name: 'Logitech G305 Lightspeed',
      disc: 0.12,
      originalPrice: 60,
      category: 'Ratones',
      image: raton6,
      inStock: true,
      specs: ["Accesible", "Rápido"],
    },
    {
      id: 17,
      name: 'Logitech MX Vertical',
      disc: 0.12,
      originalPrice: 90,
      category: 'Ratones',
      image: raton7,
      inStock: true,
      specs: ["Accesible", "Rápido"],
    },
    
    //--AURICULARES--------------------------------------------------------------------------------------
    
    {
      id: 29,
      name: 'Sony WH-1000XM5',
      disc: 0.12,
      originalPrice: 90,
      category: 'Auriculares',
      image: auricular1,
      inStock: true,
      specs: ["Accesible", "Rápido"],
    },
    {
      id: 12,
      name: 'Apple AirPods Pro 2',
      disc: 0.12,
      originalPrice: 90,
      category: 'Auriculares',
      image: auricular2,
      inStock: true,
      specs: ["Accesible", "Rápido"],
    },
    
    {
      id: 23,
      name: 'Bose QuietComfort Ultra',
      disc: 0.12,
      originalPrice: 90,
      category: 'Auriculares',
      image: auricular3,
      inStock: true,
      specs: ["Accesible", "Rápido"],
    },
    
    {
      id: 25,
      name: 'Logitech G Pro X 2 LIGHTSPEED',
      disc: 0.12,
      originalPrice: 90,
      category: 'Auriculares',
      image: auricular4,
      inStock: true,
      specs: ["Accesible", "Rápido"],
    },
    
    {
      id: 13,
      name: 'Sennheiser Momentum 4',
      disc: 0.12,
      originalPrice: 90,
      category: 'Auriculares',
      image: auricular5,
      inStock: true,
      specs: ["Accesible", "Rápido"],
    },
    
    {
      id: 16,
      name: 'JBL Tune 510BT',
      disc: 0.12,
      originalPrice: 90,
      category: 'Auriculares',
      image: auricular6,
      inStock: true,
      specs: ["Accesible", "Rápido"],
    },
    
    {
      id: 26,
      name: 'SteelSeries Arctis Nova Pro Wireless',
      disc: 0.12,
      originalPrice: 90,
      category: 'Auriculares',
      image: auricular7,
      inStock: true,
      specs: ["Accesible", "Rápido"],
    },
    
    //--MONITORES--------------------------------------------------------------------------------------

    {
      id: 28,
      name: 'ASUS ROG Swift OLED PG32UCDM',
      disc: 0.12,
      originalPrice: 90,
      category: 'Monitores',
      image: monitor1,
      inStock: true,
      specs: ["Accesible", "Rápido"],
    },
    {
      id: 27,
      name: 'Samsung Odyssey Neo G7',
      disc: 0.12,
      originalPrice: 90,
      category: 'Monitores',
      image: monitor2,
      inStock: true,
      specs: ["Accesible", "Rápido"],
    },
    {
      id: 14,
      name: 'Dell S3425DW',
      disc: 0.12,
      originalPrice: 90,
      category: 'Monitores',
      image: monitor3,
      inStock: true,
      specs: ["Accesible", "Rápido"],
    },
    {
      id: 31 ,
      name: 'LG UltraGear 27GN800-B',
      disc: 0.12,
      originalPrice: 90,
      category: 'Monitores',
      image: monitor4,
      inStock: true,
      specs: ["Accesible", "Rápido"],
    },
    {
      id: 33,
      name: 'AOC Q27G4XF',
      disc: 0.12,
      originalPrice: 90,
      category: 'Monitores',
      image: monitor5,
      inStock: true,
      specs: ["Accesible", "Rápido"],
    },
    {
      id: 34,
      name: 'Dell S2722QC',
      disc: 0.12,
      originalPrice: 90,
      category: 'Monitores',
      image: monitor6,
      inStock: true,
      specs: ["Accesible", "Rápido"],
    },
    {
      id: 15,
      name: 'Gigabyte M32U',
      disc: 0.12,
      originalPrice: 90,
      category: 'Monitores',
      image: monitor7,
      inStock: true,
      specs: ["Accesible", "Rápido"],
    },



  ]
  const productsWP = products.map( product=> {
    const price = product.originalPrice - (product.originalPrice * product.disc);
    const fixedString = price.toFixed(2);
    const finalNumber = parseFloat(fixedString);
    return {
      ...product,
      price: finalNumber
    }
  })


  const [activeTab, setActiveTab] = useState('all');
  const filteredProducts = activeTab === 'all' ? productsWP : productsWP.filter(product => product.category === activeTab);
  const {addToCart} = useCart();  
  const handleAddToCart = (productToAdd) => {
    addToCart(productToAdd)
  }
  
  return (
    <>
      <Header/>
      <main className='container'>
        <div>
          <div className=''>
              <h2 className='title'>Explora nuetro <span>Catalogo</span></h2>
              <p className='text'>Lo mejor en tecnología para ti</p>
          </div>
          {/* <div>
              <select>
              </select>
          </div> */}
        </div>
        <div>
            <div className=' text products-menu'>
              <button className={activeTab === "all" ? "active" : "" } onClick={()=>setActiveTab("all")}>Todos</button>
              <button className={activeTab === "Laptops" ? "active" : "" } onClick={()=>setActiveTab("Laptops")}>Laptops</button>
              <button className={activeTab === "Teclados" ? "active" : "" } onClick={()=>setActiveTab("Teclados")}>Teclados</button>
              <button className={activeTab === "Ratones" ? "active" : "" } onClick={()=>setActiveTab("Ratones")}>Ratones</button>
              <button className={activeTab === "Auriculares" ? "active" : "" } onClick={()=>setActiveTab("Auriculares")}>Auriculares</button>
              <button className={activeTab === "Monitores" ? "active" : "" } onClick={()=>setActiveTab("Monitores")}>Monitores</button>

            </div>
        </div>
        <section >
          <div className='products-grid'>

            {filteredProducts.map(({id, name, price,disc, originalPrice, category, image, inStock,specs}) => (
              <article key={id} className='product-card'>
                {/* imagen */}
                <div className='product-image-container'>
                  <img src={image} alt={name} className='product-image '/>
                  <div className='imageOverlay'/>
                </div>

                <div className='product-action-container'>
                  <h3 className='product-name title' >{name}</h3>
                  <div></div>
                  <span className='product-price text'>S/{price}</span>
                  <div className='specs-container'>
                    {specs.map((spec, index) => (
                      <span key={index} className='spec-item text'>{spec}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <button onClick={() =>handleAddToCart({id, name, price,disc, originalPrice, category, image, inStock,specs})} className='cart-button-container'>
                    <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                      <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 4h1.5L9 16m0 0h8m-8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-8.5-3h9.25L19 7H7.312"/>
                    </svg>
                    Agregar al Carrito
                  </button>
                </div>
              </article>
            ))}
          </div>
          
        </section>
      </main>
      <Footer/>
    </>
  )
}
