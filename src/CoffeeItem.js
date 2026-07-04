import { useDispatch } from 'react-redux'

const CoffeeItem = (props) => {
    const dispatch = useDispatch();
  return (
    <div className='item'>
      <span>{props.img} {props.name} : {props.price}원</span>
      <div>
        <button onClick={() => dispatch({ type: 'INCREASE', id: props.id })}>++</button>
        <button onClick={() => dispatch({ type: 'DECREASE', id: props.id })}>--</button>
        <span> 수량 {props.quantity}</span>
      </div>
    </div>
  )
}

export default CoffeeItem