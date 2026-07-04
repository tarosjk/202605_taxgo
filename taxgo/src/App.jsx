import { useState } from 'react'
import './App.css'
import Header from './Components/Header';
import TaxForm from './Components/TaxForm';
import TaxResult from './Components/TaxResult';

function App() {
  // 入力金額用
  const [amount, setAmount] = useState('');

  // 結果表示用
  // amountExclude: 税込金額(外税用)
  // taxExclude: 税額(外税用)
  // amountInclude: 税抜金額(内税用)
  // taxInclude: 税額(内税用)
  const [result, setResult] = useState({ amountExclude: '', taxExclude: '', amountInclude: '', taxInclude: '' });


  return (
    <div className="l-main-container">
      <div className="c-tax">

        <Header />

        <div className="c-tax__container">

          <TaxForm amount={amount} setAmount={setAmount} setResult={setResult} />

          <TaxResult result={result} />

        </div>
      </div>
    </div >
  )
}

export default App
