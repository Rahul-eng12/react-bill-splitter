export default function PeopleInput({ people, setPeople }) {
  return (
    <div className="field">
      <label>Number of People</label>

      <input
        type="number"
        min="1"
        value={people}
        onChange={(e) => setPeople(e.target.value)}
      />
    </div>
  );
}
