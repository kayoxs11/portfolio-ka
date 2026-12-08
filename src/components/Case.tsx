import type { CSSProperties } from 'react'
import { Reveal } from './Layout'
import type { CaseStudy, Img, Project, Row } from '../types'
import { t } from '../data/strings'

export const themeVars = (c: CaseStudy) => ({
  '--hero': c.theme.hero, '--stripe': c.theme.stripe, '--gal': c.theme.gal, '--band': c.theme.band, '--ink': c.theme.ink,
  '--info': c.theme.info, '--info-ink': c.theme.infoInk, '--info-acc': c.theme.infoAccent, '--head': c.theme.head ?? c.theme.infoAccent,
}) as CSSProperties

const Fig = ({ img, className = '' }: { img: Img; className?: string }) =>
  <Reveal className={`bc-fig ${className}`}><img src={img.src} alt={img.alt} width={img.w} height={img.h} loading="lazy" decoding="async" /></Reveal>

function GalleryRow({ row }: { row: Row }) {
  if (row.kind === 'pair') return <div className={`bc-row bc-${row.align ?? 'center'}`} style={{ ['--cols' as string]: row.cols ?? '1fr 1fr' }}>
    <Fig img={row.a} className={row.drop === 'a' ? 'bc-drop' : ''} /><Fig img={row.b} className={row.drop === 'b' ? 'bc-drop' : ''} /></div>
  if (row.kind === 'band') return <div className="bc-band"><Fig img={row.img} /></div>
  return <Fig img={row.img} className={row.kind === 'solo' ? 'bc-solo' : 'bc-wide'} />
}

export function TypeSection({ c }: { c: CaseStudy }) {
  const example = 'Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz 0123456789'
  return <section className="ty" style={themeVars(c)} aria-labelledby={`ty-${c.slug}`}>
    <Reveal className="bc-head"><p className="bc-eye">Tipografia</p><h2 id={`ty-${c.slug}`}>Famílias tipográficas</h2></Reveal>
    <div className="ty-grid">{c.type.map(font => <Reveal key={font.role} className={`ty-card ty-${font.role}`}>
      <p className="ty-role"><b>{font.role === 'primary' ? 'Fonte primária' : 'Fonte secundária'}</b> · {font.role === 'primary' ? 'Destaques e títulos' : 'Textos de apoio'}</p>
      <h3 className="ty-name">{font.name}</h3><span className="ty-live ty-aa" style={{ fontFamily: `${font.live ?? 'var(--sans)'}, var(--sans)` }}>Aa</span>
      <span className="ty-live ty-glyphs" style={{ fontFamily: `${font.live ?? 'var(--sans)'}, var(--sans)` }}>{example}</span>
    </Reveal>)}</div>
    <Reveal className="ty-cmp"><p className="bc-eye">Composição de exemplo</p>{c.type.map(font => <div key={font.role} className={`ty-line ty-line-${font.role}`}>
      <p className="ty-lab"><b>{font.name}</b>{font.role === 'primary' ? 'Fonte primária' : 'Fonte secundária'}</p>
      <span className="ty-live ty-phrase" style={{ fontFamily: `${font.live ?? 'var(--sans)'}, var(--sans)` }}>{c.phrase}</span>
    </div>)}</Reveal>
  </section>
}

const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)
  return .2126 * r + .7152 * g + .0722 * b
}

export function PaletteSection({ c }: { c: CaseStudy }) {
  return <section className="pl" style={themeVars(c)} aria-labelledby={`pl-${c.slug}`}>
    <Reveal className="bc-head"><p className="bc-eye">Cores</p><h2 id={`pl-${c.slug}`}>Paleta de cores</h2></Reveal>
    <div className="pl-g"><Reveal><ul className="pl-sw" style={{ ['--n' as string]: c.palette.length }}>{c.palette.map((hex, i) => <li key={i} style={{ background: hex, color: lum(hex) > .2 ? '#1F1D1B' : '#FFFFFF' }}>
      <span className="pl-i">{String(i + 1).padStart(2, '0')}</span><span className="pl-hex">{hex}</span></li>)}</ul></Reveal>
      <Reveal className="pl-orig"><figure><img src={c.paletteImg.src} alt={c.paletteImg.alt} width={c.paletteImg.w} height={c.paletteImg.h} loading="lazy" /><figcaption>Espaço reservado para a paleta original</figcaption></figure></Reveal></div>
  </section>
}

export function InfoSection({ p, c }: { p: Project; c: CaseStudy }) {
  const info: [string, string | undefined][] = [[t.sections.concept, p.concept], [t.sections.personality, p.personality], [t.sections.audience, p.audience], [t.sections.direction, p.direction]]
  const rows = info.filter(([, value]) => Boolean(value))
  return <section className="bc-info" style={themeVars(c)} aria-label="Sobre o projeto">
    <Reveal>{p.segment && <p className="bc-seg">{p.segment}</p>}<h2>{p.title}</h2></Reveal>
    <Reveal><dl>{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></Reveal>
  </section>
}

export default function BrandCase({ p, c }: { p: Project; c: CaseStudy }) {
  return <div className="bc" style={themeVars(c)}>
    <section className="bc-hero" aria-label="Apresentação do projeto"><h1 className="sr">{p.title}</h1>
      <div className="bc-logo"><img src={c.logo.src} alt={c.logo.alt} width={c.logo.w} height={c.logo.h} fetchPriority="high" /></div></section>
    <section className="bc-gal" aria-label="Galeria do projeto">{c.gallery.map((row, index) => <GalleryRow key={index} row={row} />)}</section>
    <TypeSection c={c} /><PaletteSection c={c} /><InfoSection p={p} c={c} />
  </div>
}
