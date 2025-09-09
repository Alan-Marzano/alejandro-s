'use client';

import { motion, useAnimation, animation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect } from 'react';
import dynamic from 'next/dynamic';


// Dynamic import of Bootstrap JS to initialize JavaScript components
const BootstrapJS = dynamic(() => import('bootstrap/dist/js/bootstrap.bundle.min.js'), { ssr: false });


export default function Carrusel() {


  const { ref: ref1, inView: inView1 } = useInView();
  const animation = useAnimation();

  useEffect(() => {
    console.log("use effect hook, inView = ", inView1);
    if (inView1) {
      animation.start({

        opacity: 1,
        transition: { type: 'spring', duration: 4, delay: 0.25, ease: 'ease' }
      });
    }

  }, [inView1]);

  useEffect(() => {
    // Ensure Bootstrap JS has loaded
    if (BootstrapJS && typeof window !== 'undefined') {
      // Wait for the DOM to fully render before initializing the carousel
      const initializeCarousel = () => {
        const carouselElement = document.querySelector('#carouselExample');
        if (carouselElement) {
          // Initialize the Bootstrap carousel manually
          const bootstrap = require('bootstrap');
          new bootstrap.Carousel(carouselElement, {
            interval: 2000, // Customize options here, e.g., auto-slide every 2 seconds
            ride: 'carousel',
          });
          console.log('Carousel initialized');
        }
      };


      // Initialize the carousel after the script loads
      initializeCarousel();
    }
  }, []);


  return (
    
    <div className="text-center">
      <div ref={ref1} id="carouselExample" className="carousel slide carousel-fade " data-bs-ride="carousel">
        <div className="carousel-inner" >
          <div className="carousel-item active carousel-image bg-img-1 portada" data-bs-interval="4000">
             
            <motion.h4
              initial={{ opacity: 0 }} animate={animation}
              className="portada-h4">Alejandro&apos;s</motion.h4>
            <p className="portada-p">10 años brindando la mejor calidad</p>
          </div>
          <div className="carousel-item carousel-image bg-img-2 portada" data-bs-interval="4000">
            <h4 className="portada-h4">Alejandro&apos;s</h4>
            <p className="portada-p">10 años brindando la mejor calidad</p>
          </div>
          <div className="carousel-item carousel-image bg-img-3 portada" data-bs-interval="4000">
            <h4 className="portada-h4">Alejandro&apos;s</h4>
            <p className="portada-p">10 años brindando la mejor calidad</p>
          </div>
          <div className="carousel-item carousel-image bg-img-4 portada" data-bs-interval="4000">
            <h4 className="portada-h4">Alejandro&apos;s</h4>
            <p className="portada-p">10 años brindando la mejor calidad</p>
          </div>
          <div className="carousel-item carousel-image bg-img-5 portada" data-bs-interval="4000">
            <h4 className="portada-h4">Alejandro&apos;s</h4>
            <p className="portada-p">10 años brindando la mejor calidad</p>
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
   
  );
}