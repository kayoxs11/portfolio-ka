import { Link, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import { ArrowRight, ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Page, Reveal, contactLinks } from '../components/Layout'
import { Card } from '../components/Project'
import BrandCase from '../components/Case'
import { cases } from '../data/cases'
import { projects } from '../data/projects'
import { t, person } from '../data/strings'
import type { Project } from '../types'

const useTitle = (s: string) => useEffect(() => { document.title = `${s} · ${person.name}` }, [s])
const tints = ['#E6EAD8', 'var(--pink)', '#F1E8CA', '#D6D9CA']

export function Home() {
  useTitle('Portfólio')
  return (<Page>
    <section className="hero">
      <div><p className="kick">{t.hero.kicker}</p><h1>{t.hero.title.map((line, i) => <span key={i} className="ln" style={{ animationDelay: `${i * .12}s` }}>{line}</span>)}</h1>
        <p className="lead">{t.hero.intro}</p></div>
      <div className="herovis"><img className="hphoto" src={person.photo} alt={person.portraitAlt} width={person.photoWidth} height={person.photoHeight} fetchPriority="high" /></div>
    </section>
    <section className="sec bio"><Reveal><h2>{t.know}</h2></Reveal>
      <div className="biog"><Reveal><p className="drop">{person.biography[0]}</p></Reveal><Reveal><p className="pull">{person.biography[1]}</p></Reveal></div></section>
    <section className="sec"><Reveal><h2>{t.interests}</h2></Reveal>
      <ul className="ints">{person.interests.map((x, i) => <li key={x} style={{ background: tints[i % tints.length], transform: `rotate(${[-2, 1.5, -1, 2][i % 4]}deg)` }}>{x}</li>)}</ul></section>
    <section className="sec band" style={{ background: 'var(--green)' }}><div className="two"><div><h2>{t.port.title}</h2><p className="lead">{t.port.text}</p>
      <Link className="btn" to="/projetos">{t.port.link} <ArrowRight size={18} /></Link></div>
      <ul className="names">{projects.map(p => <li key={p.id}><Link to={`/projetos/${p.slug}`}><small>{p.id}</small> {p.title}</Link></li>)}</ul></div></section>
  </Page>)
}

export function Projects() {
  useTitle('Projetos')
  return (<Page><section className="sec"><h1 className="h1">{t.pageProjects}</h1><p className="lead">{t.pageIntro}</p>
    <div className="mosaic">{projects.map((p, i) => <Reveal key={p.id} className={`m${i % 4}`}><Card p={p} tall={i % 4 === 1 || i % 4 === 2} /></Reveal>)}</div></section></Page>)
}

export function ProjectPage() {
  const { slug } = useParams()
  const i = projects.findIndex(p => p.slug === slug), p = projects[i]
  useTitle(p?.title ?? 'Projeto')
  if (!p) return <NotFound />
  const prev = projects[(i - 1 + projects.length) % projects.length], next = projects[(i + 1) % projects.length]
  const c = cases[p.slug]
  return (<Page>{c ? <BrandCase p={p} c={c} /> : <SiteCase p={p} />}
    <nav className="pn" aria-label="Projetos"><Link to={`/projetos/${prev.slug}`}><ArrowLeft size={18} /> {t.prev}: {prev.title}</Link><Link to={`/projetos/${next.slug}`}>{t.next}: {next.title} <ArrowRight size={18} /></Link></nav>
  </Page>)
}

function SiteCase({ p }: { p: Project }) {
  const info: [string, string | undefined][] = [[t.sections.concept, p.concept], [t.sections.direction, p.direction]]
  return (<div className="site" style={{ ['--a' as string]: p.accent }}>
    <section className="phead"><p className="bc-seg">{p.segment}</p><h1>{p.title}</h1></section>
    <div className="pimg"><Reveal><img className="img" src={`/projects/${p.slug}/${p.image.file}`} alt={p.image.alt} width={p.single?.w} height={p.single?.h} fetchPriority="high" /></Reveal></div>
    <section className="sec narrow"><dl className="site-info">{info.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      {p.url && <a className="btn" href={p.url} target="_blank" rel="noopener noreferrer">{t.visit}: {p.url.replace(/^https?:\/\//, '')} <ArrowUpRight size={18} aria-hidden /></a>}</section>
  </div>)
}

export function About() {
  useTitle('Sobre')
  const a = t.about
  return (<Page><section className="sec two"><div className="herovis"><img className="hphoto" src={person.photo} alt={a.portrait} width={person.photoWidth} height={person.photoHeight} loading="lazy" /></div>
    <div><h1 className="h1">{a.title}</h1><p className="lead">{person.introduction}</p><p className="muted">{person.biography[2]}</p>
      <div className="abl">{a.blocks.map(b => <div key={b.title}><h2>{b.title}</h2><p className="muted">{b.text}</p></div>)}</div></div></section></Page>)
}

export function Contact() {
  useTitle('Contato')
  const links = contactLinks()
  return (<Page><section className="sec narrow"><h1 className="h1">{t.contact.title}</h1>
    {links.length ? <><p className="lead">{t.contact.text}</p><ul className="cl">{links.map(({ k, href, label }) => <li key={k}><a href={href} target={k === 'Instagram' || k === 'WhatsApp' ? '_blank' : undefined} rel={k === 'Instagram' || k === 'WhatsApp' ? 'noopener noreferrer' : undefined}><span>{k}</span><b>{label}</b></a></li>)}</ul></>
      : <p className="lead">{t.contact.none}</p>}</section></Page>)
}

export function NotFound() {
  useTitle('404')
  return (<Page><section className="sec nf"><p className="ph-t big">404</p><h1 className="h1">{t.notFound.title}</h1><p className="lead">{t.notFound.text}</p><Link className="btn" to="/">{t.notFound.back}</Link></section></Page>)
}
