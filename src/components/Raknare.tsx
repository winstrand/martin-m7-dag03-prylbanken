// Steg 2 · useState: komponentens minne. Ändras state ritar React om komponenten.
// UPPGIFT: Gör en räknare.
//   - const [antal, setAntal] = useState(0);
//   - <p> med texten "Antal dagar: " och antal
//   - tre knappar: Plus (antal + 1), Minus (antal - 1, avstängd när antal är 0) och Nollställ (tillbaka till 0)
//   - Tips: onClick={() => setAntal(antal + 1)}

import { useState } from 'react'

export default function Raknare() {
  const [antal, setAntal] = useState(0)

  return (
    <div>
      <p>Antal dagar: {antal}</p>
      <button onClick={() => setAntal(antal + 1)}>Plus</button>
      <button onClick={() => setAntal(antal - 1)} disabled={antal === 0}>
        Minus
      </button>
      <button onClick={() => setAntal(0)}>Nollställ</button>
    </div>
  )
}
