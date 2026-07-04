import { useSelector, useDispatch } from 'react-redux';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Cart.css';

const Cart = () => {
  const items = useSelector(state => state.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isPaid, setIsPaid] = useState(false);

  if (isPaid) {
    return (
      <div className="containerC">
        <h2>결제가 완료되었습니다.</h2>
        <button className="endBtn" onClick={() => navigate('/')}>홈으로</button>
      </div>
    );
  }
  
  let total = 0;
  const cartList = [];

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (item.quantity > 0) {
      const itemTotal = item.quantity * item.price;
      total += itemTotal;

      cartList.push(
        <div className="rowC" key={item.id}>
          <span classname="">{item.img}</span>
          <span className="nameC">{item.name}</span>
          <span className="priceC">{item.price}</span>
          <span>
            {item.quantity}
            <button onClick={() => dispatch({ type: 'INCREASE', id: item.id })}>++</button>
            <button onClick={() => dispatch({ type: 'DECREASE', id: item.id })}>--</button>
          </span>
          <span className="totalC">{itemTotal}원</span>
        </div>
      );
    }
  }

  if (cartList.length === 0) {
    return (
      <div className="containerC">
        <div className="titleC">장바구니</div>
        <p>장바구니가 비어있습니다.</p>
      </div>
    );
  }

  const handlePayment = () => {
    setIsPaid(true);
    dispatch({ type: 'RESET' });
  };

  return (
    <div className="containerC">
      <div className="titleC">장바구니</div>
      <div className="headerC">
        <span className="nameC">상품명</span>
        <span className="pricec">단가</span>
        <span>수량</span>
        <span className="totalC">가격</span>
      </div>
      {cartList}
      <hr />
      <div className="footerC"> 
        <span>최종금액 : {total}원</span>
        <button onClick={handlePayment}>결제하기</button>
      </div>
    </div>
  );
};

export default Cart;