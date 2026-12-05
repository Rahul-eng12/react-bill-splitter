export default function Summary({
  tipAmount,
  totalAmount,
  perPerson,
  format,
}) {
  return (
    <div className="summary">
      <h2>Bill Summary</h2>

      <p>
        Tip Amount: <b>{format(tipAmount)}</b>
      </p>

      <p>
        Total Bill: <b>{format(totalAmount)}</b>
      </p>

      <p>
        Each Person Pays: <b>{format(perPerson)}</b>
      </p>
    </div>
  );
}
