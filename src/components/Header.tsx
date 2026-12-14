// Steg 4 · Header ska visa antalet favoriter.
// UPPGIFT: Lägg till efter </nav>:
//   <p className="header__favoriter" aria-live="polite">Favoriter: {antalFavoriter}</p>
// (aria-live gör att skärmläsare läser upp nya siffran när den ändras.)
type HeaderProps = {
  antalFavoriter: number
  onNollstall: () => void
}

export default function Header({ antalFavoriter, onNollstall }: HeaderProps) {
  return (
    <header className="header">
      <div>
        <h1>Prylbanken</h1>
        <p className="header__slogan">Låna prylar av dina grannar</p>
      </div>
      <nav aria-label="Huvudmeny">
        <a href="#start">Start</a>
        <a href="#prylar">Prylar</a>
        <a href="#om-oss">Om oss</a>
      </nav>
      <p className="header__favoriter" aria-live="polite">
        Favoriter: {antalFavoriter}
      </p>
      <button
        type="button"
        className="header__nollstall"
        onClick={onNollstall}
        disabled={antalFavoriter === 0}
      >
        Nollställ
      </button>
    </header>
  )
}
