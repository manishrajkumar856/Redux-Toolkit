import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment } from './redux/slices/counterSlice';

const App = () => {
  const num =  useSelector((state)=> state.counter.value);
  const theme = useSelector((state)=> state.theme.value);

  const dispatch = useDispatch();

  return (
    <div>
      <h1>{num}</h1>
      <button className='btn-blue' onClick={()=> dispatch(increment())}>Increment</button>
      <button className='btn-red' onClick={()=> dispatch(decrement())}>Decrement</button>
    </div>
  )
}

export default App