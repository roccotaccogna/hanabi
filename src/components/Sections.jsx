const drinks = [
  ['Pioggia Acida', 'gin, yuzu, shiso, tonica al pepe', '€ 13'],
  ['Neon Rosa', 'tequila, ibisco, lime, sale affumicato', '€ 14'],
  ['Mezzanotte', 'rum scuro, caffè freddo, cacao, amaro', '€ 14'],
  ['Asfalto Bagnato', 'mezcal, vermouth, betulla, fumo', '€ 15'],
  ['Ultimo Treno', 'whisky giapponese, miele, agrumi bruciati', '€ 16'],
]

const hours = [
  ['Mar–Gio', '00:00 – 04:00', false],
  ['Ven–Sab', '00:00 – 06:00', false],
  ['Domenica', '00:00 – 03:00', false],
  ['Lunedì', 'Chiuso', true],
]

export function About() {
  return (
    <section className="beat" id="about">
      <div className="wrap reveal">
        <div className="n">花火 — fuochi nella pioggia</div>
        <h2>Un bar che esiste solo di notte.</h2>
        <p>
          Sedici posti, un bancone di rame, e una porta senza insegna se non quella al neon rosa.
          Hanabi apre a mezzanotte e chiude quando se ne va l'ultimo. Niente lista, niente fretta:
          solo cocktail fatti come si deve mentre fuori piove.
        </p>
      </div>
    </section>
  )
}

export function Menu() {
  return (
    <section className="sec">
      <div className="wrap" id="menu">
        <div className="k">Signature</div>
        <div className="reveal">
          {drinks.map((d, i) => (
            <div className="drink" key={d[0]}>
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <span className="nm">{d[0]}</span>
              <span className="desc">{d[1]}</span>
              <span className="pr">{d[2]}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Hours() {
  return (
    <section className="sec">
      <div className="wrap" id="hours">
        <div className="k">Orari</div>
        <div className="hours reveal">
          {hours.map((h) => (
            <div key={h[0]}>
              <div className="day">{h[0]}</div>
              <div className={'time' + (h[2] ? ' closed' : '')}>{h[1]}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Location() {
  return (
    <section className="sec">
      <div className="wrap loc reveal">
        <div className="map"><div className="pin" /></div>
        <div>
          <h3>Difficile da trovare. Apposta.</h3>
          <p>
            Sotto i portici, terza porta dopo l'edicola chiusa. Cerca il bagliore rosa sull'asfalto
            bagnato: è quello il segnale.
          </p>
          <div className="addr">Vicolo dei Lampioni 7 · Milano<br />Citofono senza nome</div>
        </div>
      </div>
    </section>
  )
}

export function CTA() {
  return (
    <section className="cta" id="book">
      <div className="wrap reveal">
        <span className="eyebrow">Sedici posti · prenotazione consigliata</span>
        <h2 style={{ fontSize: 'clamp(30px,5vw,56px)', fontWeight: 700, letterSpacing: '-.03em', margin: '14px 0 26px' }}>
          Tieni il tuo sgabello.
        </h2>
        <button className="book" type="button">Prenota un posto</button>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="bigmark">HANABI</div>
        <div className="fgrid">
          <div className="fcol max-w-[250px]">
            <h5>Hanabi</h5>
            <p>Cocktail bar notturno. Apre a mezzanotte, sotto i portici, dietro il neon rosa.</p>
          </div>
          <div className="fcol">
            <h5>Visita</h5>
            <a href="#hours">Orari</a><a href="#menu">Cocktail</a><a href="#book">Prenota</a>
          </div>
          <div className="fcol">
            <h5>Segui</h5>
            <a href="#">Instagram</a><a href="#">Newsletter</a>
          </div>
          <div className="fcol">
            <h5>Contatti</h5>
            <a href="#">ciao@hanabi.bar</a><a href="#">Vicolo dei Lampioni 7</a>
          </div>
        </div>
        <div className="legal">
          <span>© 2026 HANABI — bevi responsabilmente</span>
          <span>Apre quando la città si spegne</span>
        </div>
      </div>
    </footer>
  )
}
