


import Logopic from './IMG/book.webp';
import Logopica from './IMG/pexels-pixabay-256450.jpg';
import Logopicb from './IMG/pexels-marta-dzedyshko-1042863-2067569.jpg';
import Logopicc from './IMG/pexels-jessbaileydesign-762687.jpg';
import Logopicd from './IMG/pexels-leah-newhouse-50725-1666320.jpg';
import Producta from './Books/kkh.jpeg';
import Productb from './Books/mkj.jpeg';
import Productc from './Books/vf.jpeg';
import Productd from './Books/vv.jpeg';
import Producte from './Books/ggggg.jpeg';
import Productf from './Books/9780062641540-pdpxl.jpg';
import Productg from './Books/s-pdpxl.webp';
import Producth from './Books/8bd9d2852827599b26c6ed2b94cb5cdf-pdpxl.jpg';
import { useState } from "react";
function Book() {
   const [open, setOpen] = useState(false);
  return (
    <>
   <div className='header-div'>
        <img src={Logopic} className='Logo'/>
        <span className='text-a'>Products</span>
       <div
              onClick={() => setOpen(!open)} 
        style={{
          padding: "0px 0px",
     
          color: "white",
          border: "none",
          cursor: "pointer",
          margin: "20px"
        }}
        className='cart-oo'
       >
      <svg viewBox="-2.4 -2.4 28.80 28.80" fill="none" xmlns="http://www.w3.org/2000/svg" className='Svg-image'><g id="SVGRepo_bgCarrier" stroke-width="0"><rect x="-2.4" y="-2.4" width="28.80" height="28.80" rx="14.4" fill="#ffffff" strokewidth="0"></rect></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M6.29977 5H21L19 12H7.37671M20 16H8L6 3H3M9 20C9 20.5523 8.55228 21 8 21C7.44772 21 7 20.5523 7 20C7 19.4477 7.44772 19 8 19C8.55228 19 9 19.4477 9 20ZM20 20C20 20.5523 19.5523 21 19 21C18.4477 21 18 20.5523 18 20C18 19.4477 18.4477 19 19 19C19.5523 19 20 19.4477 20 20Z" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
     
      </div>

           <div className={`slide-box ${open ? "open" : ""}` } >
                <button className="close-btn" onClick={() => setOpen(false)}>
            ✖
          </button>
        <h3>Sliding Content</h3>
        <p>This div slides in and out.</p>
         <div className="cart-footer">
          <div className="subtotal-row">
            <span className="subtotal-title">Subtotal</span>
            <span className="subtotal-price">$0</span>
          </div>
          <button className="checkout-btn">GO TO CHECKOUT</button>
        </div>
   
      </div>
      </div>
    
<hr className='border-div'></hr>

    

      <span className='text-product'>PRODUCTS</span> 

      <div className='grid-img-products'>
        <div className='div-content'>
          <img src={Producte} className='Logo-products'/>
                    <p className='span-p'>Pop-Up Toaster</p>
           <p className='span-pp'>$9.85</p>
          </div>
        <div className='div-content'>
          <img src={Producth} className='Logo-products'/>
                      <p className='span-p'>48 Laws Of Power</p>
           <p className='span-pp'>$16.34</p>
          </div>
         <div className='div-content'>
          <img src={Productc} className='Logo-products'/>
                   <p className='span-p'>Principle Of Ray Daylio</p>
           <p className='span-pp'>$8.34</p>
        </div>
    <div className='div-content'>
          <img src={Productd} className='Logo-products'/>
                        <p className='span-p'>The Alchemist</p>
           <p className='span-pp'>$5.56</p>
          </div>
       <div className='div-content'>
          <img src={Producta} className='Logo-products'/>
              <p className='span-p'>Ego Is The Enemy</p>
           <p className='span-pp'>$14.34</p>
          </div>
         <div className='div-content'>
          <img src={Productf} className='Logo-products'/>
                        <p className='span-p'>The Subtle Art Of Not Giving A Fuck</p>
           <p className='span-pp'>$3.76</p>
          </div>
       <div className='div-content'>
          <img src={Productg} className='Logo-products'/>
                 <p className='span-p'>Things! Never Say To Myself</p>
           <p className='span-pp'>$13.54</p>
          </div>
        <div className='div-content'>
          <img src={Productb} className='Logo-products'/>
               <p className='span-p'>Pop-Up Toaster</p>
           <p className='span-pp'>$16.45</p>
          </div>
      </div>

     
      <section class="newsletter-section">
  <h2>Books</h2>

  <div class="newsletter-container">
    <input 
      type="email" 
      placeholder="Enter Email Address" 
      class="newsletter-input"
    />
    <button class="newsletter-button">Join IN</button>
  </div>

  <div class="footer-links">
    <a href="#">About</a>
    <a href="#">Store Locator</a>
    <a href="#">FAQS</a>
    <a href="#">News</a>
    <a href="#">Careers</a>
    <a href="#">Contact Us</a>
  </div>
</section>
    </>
  );
}

export default Book;
