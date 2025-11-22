import logo from './logo.svg';
import './App.css';
import NavBar from './component/navbar';
import ProductCard from './component/productcard';
import Footer from './component/footer';
import StateDemo from './component/StateDemo';
import InputDemo from './component/InputDemo';
import ProductInfo from './component/ProductInfo';
import Products from './component/products';





function App() {
  return (
    <div className="App">

      <ProductInfo/>
      <InputDemo/>
      <StateDemo/>
      <Footer/>
      <NavBar/>
      <div className="row">
      <ProductCard title="laptop" description="dell" price="40000" imagePath="https://images.pexels.com/photos/30890865/pexels-photo-30890865.jpeg"></ProductCard>
      <ProductCard title="laptop" description="dell" price="40000" imagePath="https://images.pexels.com/photos/30890865/pexels-photo-30890865.jpeg"></ProductCard>
      <ProductCard title="laptop" description="dell" price="40000" imagePath="https://images.pexels.com/photos/30890865/pexels-photo-30890865.jpeg"></ProductCard>

    </div>
    <Products />
    </div>
  );
}

export default App;
