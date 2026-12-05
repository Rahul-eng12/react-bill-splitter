export default function BillInput({ bill, setBill }) {
  return (
    <div className="field">
      <label>Bill Amount (₹)</label>

      <input
        type="number"
        placeholder="Enter bill amount"
        value={bill}
        onChange={(e) => setBill(e.target.value)}
      />
    </div>
  );
}
