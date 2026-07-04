function TaxResult({ result }) {
  return (
    <div className="c-tax__result">
      <table className="c-tbl">
        <colgroup>
          <col className="c-tbl__col-amount" />
          <col className="c-tbl__col-tax" />
        </colgroup>
        <thead>
          <tr>
            <th colSpan="2">外税の場合</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>税込金額</th>
            <th>税金額</th>
          </tr>
          <tr>
            <td className="c-tbl__cell-amount">
              <span id="amount-include" className="c-tbl__amount">{result.amountExclude}</span>円
            </td>
            <td className="c-tbl__cell-amount"><span id="tax-include" className="c-tbl__amount">{result.taxExclude}</span>円
            </td>
          </tr>
        </tbody>
      </table>
      <table className="c-tbl">
        <colgroup>
          <col className="c-tbl__col-amount" />
          <col className="c-tbl__col-tax" />
        </colgroup>
        <thead>
          <tr>
            <th colSpan="2">内税の場合</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>税抜金額</th>
            <th>税金額</th>
          </tr>
          <tr>
            <td className="c-tbl__cell-amount">
              <span id="amount-exclude" className="c-tbl__amount">{result.amountInclude}</span>円
            </td>
            <td className="c-tbl__cell-amount">
              <span id="tax-exclude" className="c-tbl__amount">{result.taxInclude}</span>円
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default TaxResult;