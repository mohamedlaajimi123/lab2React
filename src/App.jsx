import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Counter from './components/Counter'
import PersonForm from './components/PersonForm'
import ShoppingList from './components/ShoppingList';
import './App.css'
import AppSettings from './components/AppSettings'
import ClickTracker from './components/ClickTracker'
import Calculator from './components/Calculator'
import TextEcho from './components/TextEcho'
import SignupForm from './components/SignUpForm'
import SignupFormWithValidation from './components/SignUpFormWithValidation'
import Thermostat from './components/Thermostat';
import FruitBasket from './components/FruitBasket';
import ProductList from './components/ProductList';
import ShoppingCart from './components/ShoppingCart';
import Checkout from './components/Checkout';

function App() {
  const groceryData = ['Milk', 'Bread', 'Eggs'];
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.name === product.name);

    if (existingItem) {
      setCart(cart.map(item => 
        item.name === product.name 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productName) => {
    setCart(cart.filter(item => item.name !== productName));
  };

  return (
    <div>
      <h1>Lab 2: State and Forms</h1>

      <div style={{ display: 'flex', gap: '20px', border: '1px solid #ccc', padding: '15px', marginBottom: '20px' }}>
        <ProductList onAddToCart={addToCart} />
        <ShoppingCart cart={cart} onRemoveFromCart={removeFromCart} />
        <Checkout cart={cart} />
      </div>

      <FruitBasket />
      
      <Thermostat />

      <SignupFormWithValidation />
      
      <Counter />
      
      <TextEcho />
      
      <Calculator />

      <ClickTracker />
      
      <PersonForm
        firstName="arselen"
        age={19}
        isStudent={true}
      />
      
      <ShoppingList initialItems={groceryData} />
      
      <AppSettings />

      <SignupForm />
    </div>
  );
}

export default App;