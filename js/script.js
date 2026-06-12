// 要素の取得
const amountInput = document.querySelector('#amount-input');
const btnCalc = document.querySelector('#btn-calc');
const btnClear = document.querySelector('#btn-clear');
const amountInclude = document.querySelector('#amount-include');
const taxInclude = document.querySelector('#tax-include');
const amountExclude = document.querySelector('#amount-exclude');
const taxExclude = document.querySelector('#tax-exclude');

// 税率の定数
const TAX_RATE = 0.10;
// const TAX_RATE_8 = 0.08;


/**
 * 外税計算の関数
 * @param {number} amount 
 * @returns {Object} 税抜金額と税額を返す
 */
const calcTaxInclude = (amount) => {
    const tax = Math.floor(amount * TAX_RATE);
    const incAmount = amount + tax;

    return { incAmount, tax };
};


/**
 * 内税計算の関数
 * @param {number} amount 
 * @returns {Object} 税抜金額と税額を返す
 */
const calcTaxExclude = (amount) => {
    const exAmount = Math.floor(amount / (1 + TAX_RATE));
    const tax = amount - exAmount;

    return { exAmount, tax };
};


/**
 * 計算ボタンのイベントリスナー
 */
btnCalc.addEventListener('click', () => {
    // 金額の取得
    const amount = amountInput.value;

    // 金額の入力がない場合などの対応
    // if (amount === '' ||
    //     amount === undefined ||
    //     amount === null ||
    //     amount === NaN || // 👈これも常にfalseなので❌ (数字以外であってもfalse 'あいうえお' === NaN, NaN === NaN も false)
    //     amount === '0'// 👈これはtruthyなので❌
    // ) {
    if (!amount || amount === '0') {
        // もしくは if (amont === '' || amount === '0') {
        // もしくは if (Number.isNaN(amount) || amount <= 0) {
        alert('金額を入力してください');
        amountInput.focus();
        return;
    }

    // 文字列から数値への変換
    const amountNum = parseInt(amount);

    // 結果の受け取り
    const resultInclude = calcTaxInclude(amountNum);
    const resultExclude = calcTaxExclude(amountNum);

    // 結果の反映
    amountInclude.textContent = resultInclude.incAmount;
    taxInclude.textContent = resultInclude.tax;
    amountExclude.textContent = resultExclude.exAmount;
    taxExclude.textContent = resultExclude.tax;
});

/**
 * クリアボタンのイベントリスナー
 */
btnClear.addEventListener('click', () => {
    // 各数値をクリアにする
    amountInput.value = '';
    amountInclude.textContent = '';
    taxInclude.textContent = '';
    amountExclude.textContent = '';
    taxExclude.textContent = '';

    // 入力欄にフォーカスを当てる
    amountInput.focus();
});