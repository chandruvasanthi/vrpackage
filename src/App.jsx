import React, { lazy, Suspense} from 'react';
import { Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import BoxLoader from './components/BoxLoader';
// import WhyChoose from './components/WhyChooseUs';

const Home = lazy(() => import('./pages/Home'))
const GetQuote = lazy(() => import('./pages/GetQuote'))
const AllProducts = lazy(() => import('./pages/AllProducts'))
const ProductDetails = lazy(() => import('./pages/ProductDetails'))
const Location = lazy(()=> import('./pages/Location'))
const Blog = lazy(()=> import('./pages/Blog/Blog'))
const BlogPost = lazy(()=> import('./pages/Blog/BlogPost'))


function App() {
  return (
     <>
          <ScrollToTop />
          <Suspense fallback={<BoxLoader />}>
  
           <Routes>
               <Route path='/' element={<Home />}/>
               <Route path='/get-quote' element={<GetQuote />} />
               <Route path='/products' element={<AllProducts />} />
               <Route path="/product/:slug" element={<ProductDetails />}/>
               <Route path="/location" element={<Location />} />
               <Route path="/blog" element={<Blog />} />
               <Route path="/blog/:slug" element={<BlogPost />} />
           </Routes>
          </Suspense>
     </>
   
  )
}

export default App;