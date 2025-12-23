import { useState } from "react";
import { Link } from "react-router-dom";

import Logopic from "./IMG/book.webp";
import Carta from "./Books/8bd9d2852827599b26c6ed2b94cb5cdf-pdpxl.jpg";
import Producth from "./Books/8bd9d2852827599b26c6ed2b94cb5cdf-pdpxl.jpg";
import Productc from "./Books/vf.jpeg";
import Productd from "./Books/vv.jpeg";
import Producte from "./Books/ggggg.jpeg";
import Logopicc from "./IMG/pexels-jessbaileydesign-762687.jpg";

function Book() {
  const [open, setOpen] = useState(false);
  const [qty, setQty] = useState(1);
  const [cartItems, setCartItems] = useState([]);

  /* ================= CART LOGIC ================= */

  const increase = () => setQty(qty + 1);
  const decrease = () => qty > 1 && setQty(qty - 1);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const found = prev.find((i) => i.id === product.id);
      if (found) {
        return prev.map((i) =>
          i.id === product.id
            ? { ...i, qty: i.qty + product.qty }
            : i
        );
      }
      return [...prev, product];
    });
    setQty(1);
  };

  const changeQty = (id, newQty) => {
    if (newQty <= 0) {
      setCartItems((prev) => prev.filter((i) => i.id !== id));
    } else {
      setCartItems((prev) =>
        prev.map((i) =>
          i.id === id ? { ...i, qty: newQty } : i
        )
      );
    }
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  /* ================= UI ================= */

  return (
    <>
      {/* HEADER */}
      <div className="header-div">
        <Link to="/">
          <img src={Logopic} className="Logo" />
        </Link>
        <span className="text-a">Books</span>

        {/* CART ICON */}
        <button className="cart-btn" >
        <svg empty-cart-DRsVygSm className='h'/>
         <svg fill="#000000" height="200px" width="50px" version="1.1" id="Capa_1" onClick={() => setOpen(true)} xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-23.15 -23.15 277.82 277.82" xml:space="preserve"><g id="SVGRepo_bgCarrier" stroke-width="0"><rect x="-23.15" y="-23.15" width="277.82" height="277.82" rx="138.91" fill="#ffffff" strokewidth="0"></rect></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <path d="M107.415,145.798c0.399,3.858,3.656,6.73,7.451,6.73c0.258,0,0.518-0.013,0.78-0.04c4.12-0.426,7.115-4.111,6.689-8.231 l-3.459-33.468c-0.426-4.12-4.113-7.111-8.231-6.689c-4.12,0.426-7.115,4.111-6.689,8.231L107.415,145.798z"></path> <path d="M154.351,152.488c0.262,0.027,0.522,0.04,0.78,0.04c3.796,0,7.052-2.872,7.451-6.73l3.458-33.468 c0.426-4.121-2.569-7.806-6.689-8.231c-4.123-0.421-7.806,2.57-8.232,6.689l-3.458,33.468 C147.235,148.377,150.23,152.062,154.351,152.488z"></path> <path d="M96.278,185.088c-12.801,0-23.215,10.414-23.215,23.215c0,12.804,10.414,23.221,23.215,23.221 c12.801,0,23.216-10.417,23.216-23.221C119.494,195.502,109.079,185.088,96.278,185.088z M96.278,216.523 c-4.53,0-8.215-3.688-8.215-8.221c0-4.53,3.685-8.215,8.215-8.215c4.53,0,8.216,3.685,8.216,8.215 C104.494,212.835,100.808,216.523,96.278,216.523z"></path> <path d="M173.719,185.088c-12.801,0-23.216,10.414-23.216,23.215c0,12.804,10.414,23.221,23.216,23.221 c12.802,0,23.218-10.417,23.218-23.221C196.937,195.502,186.521,185.088,173.719,185.088z M173.719,216.523 c-4.53,0-8.216-3.688-8.216-8.221c0-4.53,3.686-8.215,8.216-8.215c4.531,0,8.218,3.685,8.218,8.215 C181.937,212.835,178.251,216.523,173.719,216.523z"></path> <path d="M218.58,79.08c-1.42-1.837-3.611-2.913-5.933-2.913H63.152l-6.278-24.141c-0.86-3.305-3.844-5.612-7.259-5.612H18.876 c-4.142,0-7.5,3.358-7.5,7.5s3.358,7.5,7.5,7.5h24.94l6.227,23.946c0.031,0.134,0.066,0.267,0.104,0.398l23.157,89.046 c0.86,3.305,3.844,5.612,7.259,5.612h108.874c3.415,0,6.399-2.307,7.259-5.612l23.21-89.25C220.49,83.309,220,80.918,218.58,79.08z M183.638,165.418H86.362l-19.309-74.25h135.895L183.638,165.418z"></path> <path d="M105.556,52.851c1.464,1.463,3.383,2.195,5.302,2.195c1.92,0,3.84-0.733,5.305-2.198c2.928-2.93,2.927-7.679-0.003-10.607 L92.573,18.665c-2.93-2.928-7.678-2.927-10.607,0.002c-2.928,2.93-2.927,7.679,0.002,10.607L105.556,52.851z"></path> <path d="M159.174,55.045c1.92,0,3.841-0.733,5.306-2.199l23.552-23.573c2.928-2.93,2.925-7.679-0.005-10.606 c-2.93-2.928-7.679-2.925-10.606,0.005l-23.552,23.573c-2.928,2.93-2.925,7.679,0.005,10.607 C155.338,54.314,157.256,55.045,159.174,55.045z"></path> <path d="M135.006,48.311c0.001,0,0.001,0,0.002,0c4.141,0,7.499-3.357,7.5-7.498l0.008-33.311c0.001-4.142-3.356-7.501-7.498-7.502 c-0.001,0-0.001,0-0.001,0c-4.142,0-7.5,3.357-7.501,7.498l-0.008,33.311C127.507,44.951,130.864,48.31,135.006,48.311z" className='h'></path> </g> </g></svg>
        </button>

        {/* CART DRAWER */}
        <div className={`slide-box ${open ? "open" : ""}`}>
          <button className="close-btn" onClick={() => setOpen(false)}>
            ✖
          </button>

          <h2>Your Cart</h2>

          {cartItems.length === 0 && <p>Your cart is empty</p>}

          {cartItems.map((item) => (
            <div key={item.id} className="cart-row">
              <img src={item.image} className="cart-item-img" />

              <div className="cart-info">
                <p>{item.title}</p>
                <p>${item.price}</p>

                <div className="quantity-box">
                  <button onClick={() => changeQty(item.id, item.qty - 1)}>
                    −
                  </button>
                  <span>{item.qty}</span>
                  <button onClick={() => changeQty(item.id, item.qty + 1)}>
                    +
                  </button>
                </div>
              </div>

              <button
                className="remove-btn"
                onClick={() => changeQty(item.id, 0)}
              >
                ×
              </button>
            </div>
          ))}

          {cartItems.length > 0 && (
            <>
              <hr />
              <div className="subtotal-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <button className="checkout-btn">GO TO CHECKOUT</button>
            </>
          )}
        </div>
      </div>

      <hr className="border-div" />

      {/* PRODUCT SECTION */}
      <div>
        <img src={Carta} className="Product" />
      </div>

      <div className="product-container">
        <h1 className="product-title">The 48 Laws Of Power</h1>

        <p className="product-description">
         Drawn from 3,000 years of the history of power, this guide helps readers achieve for themselves what Queen Elizabeth I, Henry Kissinger, Louis XIV and Machiavelli learnt the hard way.
Drawn from 3,000 years of the history of power, this is the definitive guide to help readers achieve for themselves what Queen Elizabeth I, Henry Kissinger, Louis XIV and Machiavelli learnt the hard way. Law 1: Never outshine the master Law 2: Never put too much trust in friends; learn how to use enemies Law 3: Conceal your intentions Law 4: Always say less than necessary. The text is bold and elegant, laid out in black and red throughout and replete with fables and unique word sculptures. The 48 laws are illustrated through the tactics, triumphs and failures of 
great figures from the past who have wielded - or been victimised by - power.
        </p>

        <div className="quantity-row">
          <span>Quantity</span>

          <div className="quantity-box">
            <button onClick={decrease}>−</button>
            <span>{qty}</span>
            <button onClick={increase}>+</button>
          </div>

          <span className="price">$16.34</span>
        </div>

        <button
          className="add-btn"
          onClick={() =>
            addToCart({
              id: "48 laws",
              title: "The 48 Laws Of Power",
              price: 16.34,
              qty,
              image: Carta,
            })
          }
        >
          ADD TO CART
        </button>
      </div>

      {/* TRENDING */}
      <span className="text-ab">Trending</span>
 
    
          <div className='grid-img-products'>
            <div className='div-content'>
              <Link to="/producta">    <img src={Producte} className='Logo-products'/></Link>
                        <p className='span-p'>Pop-Up Toaster</p>
               <p className='span-pp'>$9.85</p>
              </div>
            <div className='div-content'>
                      <Link to="/productd">  <img src={Producth} className='Logo-products'/></Link>
                          <p className='span-p'>48 Laws Of Power</p>
               <p className='span-pp'>$16.34</p>
              </div>
             <div className='div-content'>
                       <Link to="/productc">  <img src={Productc} className='Logo-products'/></Link>
                       <p className='span-p'>Principle Of Ray Daylio</p>
               <p className='span-pp'>$8.34</p>
            </div>
        <div className='div-content'>
          <Link to="/producte"> <img src={Productd} className='Logo-products'/></Link>
                            <p className='span-p'>The Alchemist</p>
               <p className='span-pp'>$5.56</p>
              </div>
              </div>
                  <div className='SHop-now-button-div'>
                      <div><img src={Logopicc} className='Logo-products-a'/></div>
                      <span className='text-ac'>Creative harmonious living</span>
                      <span className='text-ad'>
                        RAOUF Products are all made to standard sizes so that you can mix and match them freely.
                      </span>
                     <Link to="/Product">  <button className='Button-now'>
                      <span className='text-button'>Button now</span>
                      </button>
                      </Link> 
                    </div>
    </>
  );
}

export default Book;