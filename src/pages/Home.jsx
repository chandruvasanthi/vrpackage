import React, { lazy } from 'react';
import { Helmet } from 'react-helmet-async'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'


const About = lazy(() => import('../components/About'));
const MissionVision = lazy(() => import('../components/MissionVision'));
const Products = lazy(() => import('../components/Products'));
const Process = lazy(() => import('../components/Process'));
const Gallery = lazy(() => import('../components/Gallery'));
const WhyChoose = lazy(() => import('../components/WhyChooseUs'));
const Contact = lazy(() => import('../components/Contact'));
const Faq = lazy(() => import('../components/Faq'));
const WhatsApp = lazy(() => import('../components/WhatsApp'));
const Footer = lazy(() => import('../components/Footer'));
const CorrugatedBox3D = lazy(()=> import('../components/CorrugatedBox3D'));
const Testimonials = lazy(()=>import('../components/Testimonials'));

function Home() {
  return (
    <>
      <div id="top">
       <Helmet>
        <title> VR Package | Corrugated Box Manufacturers </title>
        <meta name='description' content='VR Package is a premium corrugated box manufacturing company providing carton boxes, printed packaging and industrial packaging solutions.' />
        <meta name='keywords' content='corrugated boxes, carton boxes, packaging company, corrugated box manufacturers, Industrial Packaging,Carton Box Suppliers,packaging solutions'/>
        <link rel="canonical" href="https://www.vrpackage.in/" />
        <meta property='og:title' content='VR Package | Corrugated Box Manufacturers' />
        <meta property='og:description' content='Premium corrugated packaging solutions and custom carton box manufacturing in Salem, Tamil Nadu.' />
        <meta property="og:url" content="https://www.vrpackage.in/" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="VR Package" />
      </Helmet>

      <Navbar />
      
      <main>
      <Hero />
      <About />
      <MissionVision />
      <Products />
      <Process />
      {/* <Gallery /> */}
        <CorrugatedBox3D />
      {/* <WhyChoose /> */}
      <Contact />
      <Faq />
      <Testimonials />
      <WhatsApp />
     </main>

      <Footer />

      </div>
    </>
  )
}

export default Home;