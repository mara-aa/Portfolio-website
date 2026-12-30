import { useState, type CSSProperties } from 'react'

const assets = {
  logo: '/assets/ab791e0421e20333.svg',
  lock: '/assets/a08b9642bdc9a604.svg',
  stamp: '/assets/8a42c565bcca0ab8.svg',
  portraitMask: '/assets/073884eac3b0b9ea.svg',
  portrait: '/assets/ebc3651369c8dedb.png',
}

const navigation = [['Work', 'About'], ['Writing', 'Contact']]

const requests = [
  {
    label: 'REQUEST QUOTE',
    href: "mailto:maranwauwa@gmail.com?bcc=nwauwa.amarachi@gmail.com&subject=Request%20Quote&body=Hi%20Mara!%20%0D%0AI'd%20like%20to%20request%20a%20quote%20for%20%5Binsert%20service%5D.%0D%0A%0D%0ABest%20regards%2C%0D%0A%5Binsert%20your%20name%5D.",
    colors: 'bg-mara-pink text-white md:w-[calc(323*var(--u))]',
  },
  {
    label: 'REQUEST PORTFOLIO',
    href: "mailto:maranwauwa@gmail.com?subject=Request%20Portfolio&body=Hi%20Mara!%20%0D%0AI%20came%20across%20your%20website%20and%20I'd%20like%20to%20see%20what%20else%20you've%20done.%20%0D%0A%0D%0AKindly%20send%20your%20portfolio%20across.%0D%0A%0D%0ABest%20regards%2C%0D%0A%5Binsert%20your%20name%5D.",
    colors: 'bg-mara-blush text-mara-plum md:w-[calc(359*var(--u))]',
  },
]

const socials = [
  ['Instagram', 'https://instagram.com/mara_aa_'],
  ['LinkedIn', 'https://linkedin.com/in/amarachinwauwa'],
  ['TikTok', 'https://www.tiktok.com/@mara_aa_'],
  ['Twitter', 'https://x.com/mara_aa_'],
  ['Gida Type', 'https://gidatype.com'],
]

const introduction = [
  'I’m ',
  'Mara Nwauwa',
  ', a multidisciplinary designer & brand strategist working across branding, architecture & type design to create brands, spaces & accessible typefaces for bold people & ambitious businesses around the world.',
]

function SiteHeader() {
  const [missingLogo, setMissingLogo] = useState(false)

  return (
    <header className="mx-auto rounded-[20px] bg-[#f4f0ed] md:relative md:h-[calc(108*var(--u))] md:w-[calc(1097*var(--u))] md:rounded-[calc(32*var(--u))]">
      <nav aria-label="Site sections" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 px-3 py-4 md:h-full md:p-0">
        <div className="flex w-full justify-center md:w-auto">
          {missingLogo ? <span className="font-extrabold text-mara-pink">MARA</span> : (
            <img src={assets.logo} onError={() => setMissingLogo(true)} alt="Mara" width="169" height="40" className="h-auto w-[100px] md:w-[calc(169*var(--u))]" />
          )}
        </div>
        {navigation.map((group, index) => (
          <ul key={group[0]} className={`flex items-center gap-4 md:absolute md:gap-[calc(34*var(--u))] ${index === 0 ? 'md:left-[15.95%]' : 'md:left-[68.19%]'}`}>
            {group.map((label) => (
              <li key={label} className="flex items-start gap-[2px] whitespace-nowrap text-[#231f2073] md:gap-[calc(3*var(--u))]">
                {label}<span className="sr-only"> (coming soon)</span>
                <img src={assets.lock} alt="" width="9" height="12" className="h-auto w-[6px] opacity-45 md:w-[calc(9*var(--u))]" />
              </li>
            ))}
          </ul>
        ))}
      </nav>
    </header>
  )
}

function Introduction() {
  return (
    <p className="text-[clamp(20px,4.8vw,28px)] leading-[1.4] text-[#2b0414] md:text-[calc(48*var(--u))]">
      <span className="sr-only">{introduction.join('')}</span>
      <span aria-hidden="true">
        {introduction.map((part, partIndex) => {
          const start = introduction.slice(0, partIndex).join('').length
          return (
            <span key={part} className={partIndex === 1 ? 'text-mara-pink' : undefined}>
              {Array.from(part, (character, index) => character === ' ' ? ' ' : (
                <span key={index} className="motion-safe:relative motion-safe:animate-intro-letter" style={{ animationDelay: `${(start + index) * 2.25225}ms` }}>
                  {character}
                </span>
              ))}
            </span>
          )
        })}
      </span>
    </p>
  )
}

function Portrait() {
  const [missingImage, setMissingImage] = useState(false)
  const [missingFrame, setMissingFrame] = useState(false)
  const maskStyle: CSSProperties = { maskImage: `url("${assets.portraitMask}")` }

  return (
    <figure className={`relative mx-auto aspect-[479.389/527.367] w-full max-w-[360px] md:mt-[calc(65*var(--u))] md:max-w-none ${missingFrame ? 'bg-mara-pink' : ''}`}>
      {!missingFrame && <img src={assets.stamp} alt="" width="479" height="527" onError={() => setMissingFrame(true)} className="block h-auto w-full" />}
      <div className="absolute top-[10.35%] left-[11.38%] h-[79.31%] w-[77.24%] bg-mara-blush mask-size-[100%_100%] mask-no-repeat" style={maskStyle}>
        {missingImage ? (
          <div role="img" aria-label="Portrait unavailable" className="grid size-full place-items-center px-2 text-center text-mara-plum">Mara Nwauwa</div>
        ) : (
          <img src={assets.portrait} alt="Portrait of Mara Nwauwa" onError={() => setMissingImage(true)} className="absolute top-[-13.04%] left-[-1.64%] h-[121.74%] w-[103.14%] max-w-none" />
        )}
      </div>
    </figure>
  )
}

export default function App() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-[1728px] flex-col px-5 pt-6 pb-6 text-[14px] md:px-[calc(128*var(--u))] md:pt-[calc(76*var(--u))] md:pb-[calc(53*var(--u))] md:text-[max(14px,calc(24*var(--u)))]">
      <SiteHeader />
      <main className="mt-8 grid items-start gap-9 md:mt-[calc(46*var(--u))] md:grid-cols-[935fr_479fr] md:gap-[calc(58*var(--u))]">
        <div>
          <h1 className="mb-3 font-mara-light text-[clamp(54px,13vw,84px)] leading-[normal] font-extralight text-mara-plum md:-ml-[calc(6*var(--u))] md:mb-0 md:h-[calc(173*var(--u))] md:text-[calc(128*var(--u))]">
            Hello!
          </h1>
          <Introduction />
          <div className="mt-6 flex flex-wrap gap-3 md:mt-[calc(45*var(--u))] md:gap-[calc(32*var(--u))]">
            {requests.map(({ label, href, colors }) => (
              <a key={label} href={href} className={`inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-[16px] px-4 text-center font-mara-extra text-[15px] leading-[normal] font-extrabold tracking-[0.02em] hover:bg-mara-blush hover:font-mara-bold hover:font-bold hover:tracking-[-0.02em] hover:text-mara-plum focus-visible:bg-mara-blush focus-visible:text-mara-plum md:h-[calc(74*var(--u))] md:rounded-[calc(27.75*var(--u))] md:px-0 md:text-[max(14px,calc(27.75*var(--u)))] ${colors}`}>
                {label}
              </a>
            ))}
          </div>
        </div>
        <Portrait />
      </main>
      <footer className="mt-auto pt-7 leading-[normal] md:pt-[calc(77*var(--u))]">
        <div className="flex flex-wrap items-center justify-between gap-x-5 md:flex-nowrap">
          <ul aria-label="Social links" className="flex flex-wrap gap-x-4 md:gap-x-[calc(32*var(--u))]">
            {socials.map(([label, href]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center whitespace-nowrap underline [text-underline-position:from-font] hover:text-mara-plum ${label === 'Gida Type' ? 'text-mara-pink' : ''}`}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p className="py-2 md:whitespace-nowrap">© 2026. Full Website Coming Soon.</p>
        </div>
      </footer>
    </div>
  )
}
