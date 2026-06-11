// ===================================================
// 【ステップ1】掛け算を行う関数を作成しよう
// ===================================================
const multiply = (a, b) => {
    return a * b;
};
console.log(multiply(10, 12.34));

// ===================================================
// 【ステップ2】掛け算をして、さらに小数点以下を切り捨てる関数を作成しよう
// ===================================================
const multiplyAndFloor = (a, b) => {
    return Math.floor(a * b);
};

console.log(multiplyAndFloor(10, 12.34));


// ===================================================
// 【ステップ3】入力欄に入力された値を「数値」に変換しよう
// ===================================================
const inputNum = document.querySelector('#inputNum');
const calcButton = document.querySelector('#calcButton');

calcButton.addEventListener('click', () => {
    const num = inputNum.value;
    const parsedNum = parseInt(num);
    console.log(parsedNum);
    console.log(typeof parsedNum);
});


// ===================================================
// 【ステップ4】2つの入力欄から数値を取得し、掛け算と切り捨てを実行しよう
// ===================================================
// 要素の取得
const inputMultiply1 = document.querySelector('#inputMultiply1');
const inputMultiply2 = document.querySelector('#inputMultiply2');

const multiplyButton = document.querySelector('#multiplyButton');

multiplyButton.addEventListener('click', () => {
    const num1 = parseInt(inputMultiply1.value);
    const num2 = parseInt(inputMultiply2.value);

    console.log(multiplyAndFloor(num1, num2));
});


// ===================================================
// 【ステップ5】複数の結果（オブジェクト）を返す関数を使ってみよう
// ===================================================
const calculateDivision = (dividend, divisor) => {
    // 1. 商 (quotient) を計算（端数切り捨て）
    const quotient = Math.floor(dividend / divisor);
    // 2. 余り (remainder) を計算
    const remainder = dividend % divisor;
    // 3. オブジェクトにして返却（短縮表記を使用）
    /*
    return {
        quotient: quotient,
        remainder: remainder,
    }
    */
    return { quotient, remainder }
};
// 動作確認用
const divResult = calculateDivision(10, 3);
console.log(divResult); // { quotient: 3, remainder: 1 } が出ればOK
console.log(`商: ${divResult.quotient}, 余り: ${divResult.remainder}`);