import { useState, useRef } from 'react'

function TaxForm({ amount, setAmount, setResult }) {

  const TAX_RATE = 0.10;
  const amountInput = useRef(null);

  /**
 * 外税計算の関数
 * @param {number} amount 
 * @returns {Object} 税込金額と税額を返す
 */
  const calcExcludeTax = (amount) => {
    const taxExclude = Math.floor(amount * TAX_RATE);
    const amountExclude = amount + taxExclude;

    return { amountExclude, taxExclude };
  };


  /**
   * 内税計算の関数
   * @param {number} amount 
   * @returns {Object} 税抜金額と税額を返す
   */
  const calcIncludeTax = (amount) => {
    const amountInclude = Math.floor(amount / (1 + TAX_RATE));
    const taxInclude = amount - amountInclude;

    return { amountInclude, taxInclude };
  };

  /**
   * 送信イベントハンドリング
   * @param {Event} e  
   * @returns void
   */
  function handleSubmit(e) {
    e.preventDefault();

    if (!amount || amount === '0') {
      // もしくは if (amont === '' || amount === '0') {
      // もしくは if (Number.isNaN(amount) || amount <= 0) {
      alert('金額を入力してください');
      amountInput.current.focus();
      return;
    }

    const amountNum = parseInt(amount);
    const { amountExclude, taxExclude } = calcExcludeTax(amountNum);
    const { amountInclude, taxInclude } = calcIncludeTax(amountNum);

    setResult({ amountExclude, taxExclude, amountInclude, taxInclude });
  }

  /**
   * クリアイベントハンドリング
   */
  function handleClear() {
    setAmount('');
    setResult({ amountExclude: '', taxExclude: '', amountInclude: '', taxInclude: '' });
    amountInput.current.focus();
  }

  return (
    <form action="" onSubmit={handleSubmit}>
      <div className="c-tax__form">
        <div className="c-tax__item">
          <label htmlFor="amount-input" className="c-tax__input-label">金額</label>
          <input
            type="number"
            id="amount-input"
            ref={amountInput}
            value={amount}
            max="999999999"
            min="0"
            className="c-tax__input"
            onChange={(e) => { setAmount(e.target.value) }}
          />
          円
        </div>
        <div className="c-tax__controls">
          <button id="btn-calc" className="c-btn c-btn__primary">計算する</button>
          <button id="btn-clear" className="c-btn c-btn__clear" type="button" onClick={handleClear}>クリア</button>
        </div>
      </div>
    </form>
  )
}

export default TaxForm;