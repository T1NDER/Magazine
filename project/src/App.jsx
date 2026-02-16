import './App.css'
import { ShopItemFunc } from './components/ShopItemFunc';
import zaraTshirt from './assets/T-Shirt1.jpg'; 

const itemsList = {
  brand: "Zara",
  title: "Футболка",
  description: "Футболка бренда Zara",
  descriptionFull: "Базовая футболка из мягкого хлопка с классическим кроем, круглым вырезом и короткими рукавами. Минималистичный дизайн в нейтральных цветах (белый, чёрный, серый) легко сочетается с любым гардеробом. Универсальная, комфортная, сохраняет форму после стирки — идеальная основа для повседневных образов.",
  price: 50000,
  currency: "₽",
  image: zaraTshirt
};


function App() {
  return (
    <div className="container">
      <div className="background-element"></div>
      <div className="highlight-window">
        <div className="highlight-overplay"></div>
      </div>
      <div className="window">
        <div className="product-img">
          <img src={itemsList.image} alt="Футболка бренда Zara" />
        </div>
        <div className="purchase-info">
          <ShopItemFunc items={itemsList} />
        </div>
      </div>
    </div>
  )
}

export default App
