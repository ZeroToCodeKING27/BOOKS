import { BrowserRouter, Routes, Route } from "react-router-dom";
import Book from "./Book.jsx";
import Product from "./Product.jsx";
import Producta from "./Producta.jsx";
import Productb from "./Productb.jsx";
import Productc from "./Productc.jsx";
import Productd from "./Productd.jsx";
import Producte from "./Producte.jsx";
import Productf from "./Productf.jsx";
import Producth from "./Producth.jsx";
import Productg from "./Productg.jsx";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Book />} />
        <Route path="/product" element={<Product />} />
 <Route path="/producta" element={<Producta />} />
  <Route path="/productb" element={<Productb />} />
    <Route path="/productc" element={<Productc />} />
      <Route path="/productd" element={<Productd />} />
     <Route path="/producte" element={<Producte />} />
      <Route path="/productf" element={<Productf />} />
   <Route path="/producth" element={<Producth />} />
      <Route path="/productg" element={<Productg />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;