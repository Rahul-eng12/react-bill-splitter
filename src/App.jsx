import React  from 'react";
import { useState } from "react";
import BillInput from "./BillInput";
import TipSelector from "./TipSelector";
import PeopleInput from "./PeopleInput";
import Summary from "./Summary";

export default function App() {
  const [bill, setBill] = useState("");
  const [tip, setTip] = useState(10);
  const [people, setPeople] = useState(1);

  const tipAmount = (Number(bill) * Number(tip)) / 100;
  const totalAmount = Number(bill) + tipAmount;
  const perPerson = totalAmount / Number(people);

  const error =
    Number(bill) < 0 ||
    Number(tip) < 0 ||
    Number(people) < 1 ||
    !Number.isInteger(Number(people));

  const reset = () => {
    setBill("");
    setTip(10);
    setPeople(1);
  };

  const format = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
    }).format(amount);

  return (
    <main className="page">
      <section className="calculator">
        <h1>Tip & Bill Split Calculator</h1>

        <BillInput bill={bill} setBill={setBill} />

        <TipSelector tip={tip} setTip={setTip} />

        <PeopleInput people={people} setPeople={setPeople} />

        {error && (
          <p className="error">
            Please enter valid values.
          </p>
        )}

        <Summary
          tipAmount={error ? 0 : tipAmount}
          totalAmount={error ? 0 : totalAmount}
          perPerson={error ? 0 : perPerson}
          format={format}
        />

        <button onClick={reset}>Reset</button>
      </section>
    </main>
  );
}
