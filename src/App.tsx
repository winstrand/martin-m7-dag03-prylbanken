// Steg 5 · State bor i den komponent som ÄGER datan: favoriterna behövs av både Header och korten,
// så state ligger i App (deras gemensamma parent). Det kallas att "lyfta state".
// UPPGIFT:
//   - const [favoriter, setFavoriter] = useState<number[]>([]);
//   - function hanteraToggle(id: number) { setFavoriter(toggleFavorit(favoriter, id)); }
//   - skicka antalFavoriter={favoriter.length} till Layout
//   - skicka favoriter={favoriter} och onToggleFavorit={hanteraToggle} till Prylar
import { useState } from 'react'

import Layout from './components/Layout.tsx'
import Prylar from './components/Prylar.tsx'
import Card from './components/Card.tsx'
import { prylar } from './data/prylar.ts'
import { toggleFavorit } from './utils/favoriter.ts'

export default function App() {
  const [favoriter, setFavoriter] = useState<number[]>([])

  function hanteraToggle(id: number) {
    setFavoriter(toggleFavorit(favoriter, id))
  }

  function nollstallFavoriter() {
    setFavoriter([])
  }

  return (
    <Layout antalFavoriter={favoriter.length} onNollstall={nollstallFavoriter}>
      <Prylar
        prylar={prylar}
        favoriter={favoriter}
        onToggleFavorit={hanteraToggle}
      />
      <Card rubrik="Så funkar det">
        <ol>
          <li>Hitta en pryl hos en granne.</li>
          <li>Tryck på Låna.</li>
          <li>Hämta, använd och lämna tillbaka.</li>
        </ol>
      </Card>
    </Layout>
  )
}
