import { useState } from "react";

const BROTHERS_RATIO = 2;
const SISTERS_RATIO = 1;

function normalize_number(input: string): null | number {
  const converted_number = Number(input)
  return input.trim() === "" || isNaN(converted_number) ? null : converted_number
}

function App() {
  const [totalLand, setTotalLand] = useState<null | number>(null);
  const [numOfBrothers, setNumOfBrothers] = useState<null | number>(null);
  const [numOfSisters, setNumOfSisters] = useState<null | number>(null);
  const totalShares =
    numOfBrothers !== null &&
      numOfSisters !== null ? (numOfBrothers * 2) + numOfSisters : null

  const brothersDistribution =
    totalLand !== null &&
      totalShares !== null &&
      numOfBrothers !== null &&
      numOfSisters !== null ? totalLand * BROTHERS_RATIO / totalShares : null

  const sistersDistribution =
    totalLand !== null &&
      totalShares !== null &&
      numOfBrothers !== null &&
      numOfSisters !== null ? totalLand * SISTERS_RATIO / totalShares : null

  return <div className="h-dvh w-dvw bg-neutral-100 p-4 flex flex-col gap-4">
    <div className="px-2 py-4 rounded border-2 border-black flex flex-col gap-4 text-xl bg-slate-200">
      <div className="flex relative">
        <label htmlFor="total-property-amount" className="display absolute bg-slate-200 rounded text-xs left-[1.5%] top-[-10%] px-1.5">Total</label>
        <input type="number" id="total-property-amount" onChange={e => setTotalLand(
          normalize_number(e.target.value)
        )}
          className="flex-1 border-2 border-neutral-500 rounded p-2 min-w-0 focus-within:border-black" />
      </div>
      <div className="flex relative">
        <label htmlFor="total-brothers" className="display absolute bg-slate-200 rounded text-xs left-[1.5%] top-[-10%] px-1.5">Brothers</label>
        <input type="number" id="total-brothers" onChange={e => setNumOfBrothers(
          normalize_number(e.target.value)
        )}
          className="flex-1 border-2 border-neutral-500 rounded p-2 min-w-0 focus-within:border-black" />
      </div>
      <div className="flex relative">
        <label htmlFor="total-sisters" className="display absolute bg-slate-200 rounded text-xs left-[1.5%] top-[-10%] px-1.5">Sisters</label>
        <input type="number" id="total-sisters" onChange={e => setNumOfSisters(
          normalize_number(e.target.value)
        )}
          className="flex-1 border-2 border-neutral-500 rounded p-2 min-w-0 focus-within:border-black" />
      </div>
    </div>

    <div className="flex flex-col rounded bg-slate-200 border-2 border-black p-2">
      <div className="flex-1 flex flex-col rounded p-2 overflow-hidden">
        <p className="text-slate-900 font-medium">Brothers:</p>
        <p className="wrap-anywhere text-xl">{brothersDistribution ?? "—"}</p>
      </div>

      <div className="flex-1 flex flex-col rounded p-2 overflow-hidden">
        <p className="text-slate-900 font-medium">Sisters:</p>
        <p className="wrap-anywhere text-xl">{sistersDistribution ?? "—"}</p>
      </div>
    </div>
  </div>;
}

export default App
