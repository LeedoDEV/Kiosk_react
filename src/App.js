import './App.css';
import { useSelector } from 'react-redux';
import { Routes, Route, useNavigate } from 'react-router-dom';
import CoffeeItem from './CoffeeItem';
import Cart from './Cart';

function App() {
  const items = useSelector(state => state.items);
  const navigate = useNavigate();

  const espresso = [];
  for(let i = 0; i < 3; i++) {
    const item = items[i];

    espresso.push(
      <CoffeeItem
      key={item.id}
      id={item.id}
      img={item.img}
      name={item.name}
      price={item.price}
      quantity={item.quantity}
      ></CoffeeItem>
    );
  }

  const coldbrew = [];
  for(let i = 3; i < 6; i++) {
    const item = items[i];
    coldbrew.push(
      <CoffeeItem
      key={item.id}
      id={item.id}
      img={item.img}
      name={item.name}
      price={item.price}
      quantity={item.quantity}
      ></CoffeeItem>
    );
  }

  const shake = [];
  for(let i = 6; i < 9; i++) {
    const item = items[i];
    shake.push(
      <CoffeeItem
      key={item.id}
      id={item.id}
      img={item.img}
      name={item.name}
      price={item.price}
      quantity={item.quantity}
      ></CoffeeItem>
    );
  }

  return (
    <div id="topContainer">
    <div id="header">
      <button id="homeButton" onClick={() => navigate('/')}>홈</button>
      <h1 id="title">LDY Coffee</h1>
      <button id="cartButton" onClick={() => navigate('/cartP')}>장바구니</button>
    </div>

    <div id="menuBar">
      <button id="menuBtn" onClick={() => navigate('/espressoP')}>에스프레소</button>
      <button id="menuBtn" onClick={() => navigate('/coldbrewP')}>콜드브루</button>
      <button id="menuBtn" onClick={() => navigate('/shakeP')}>쉐이크</button>
    </div>

    <div id="itemContainer">
      <Routes>
        <Route path="/" element={
          <div id="start">
            <h2 id="startText">여기에서 주문하세요</h2>
            <button id="startBtn" onClick={() => navigate('/espressoP')}>주문하기</button>
          </div>
        } />
        <Route path="/espressoP" element={<div>{espresso}</div>} />
        <Route path="/coldbrewP" element={<div>{coldbrew}</div>} />
        <Route path="/shakeP" element={<div>{shake}</div>} />
        <Route path="/cartP" element={<Cart />} />
      </Routes>
    </div>
  </div>
  );
}

export default App;