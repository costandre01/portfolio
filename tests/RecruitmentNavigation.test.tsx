import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { Hero } from '../src/components/Hero'
import { Footer } from '../src/components/Footer'
import { Header } from '../src/components/Header'
import { Projects } from '../src/components/Projects'

describe('Recruitment navigation', () => {
  it('exposes projects, the PDF and direct contact from the hero', () => {
    render(<Hero />)
    expect(screen.getByText('Software Developer')).toBeTruthy()
    expect(screen.getByRole('link', { name: 'View projects' }).getAttribute('href')).toBe('#projects')
    expect(screen.getByRole('link', { name: /Download CV/ }).getAttribute('href')).toBe('/cv/andre-costa-cv.pdf')
    expect(screen.getByRole('link', { name: 'Email me' }).getAttribute('href')).toBe('mailto:costandre01@gmail.com')
    expect(screen.getByRole('link', { name: /Deskentra.*Personal project/ }).getAttribute('href')).toBe('/projects/deskentra')
    expect(screen.getByRole('link', { name: /Vekstoria.*Personal project/ }).getAttribute('href')).toBe('/projects/vekstoria')
  })

  it('provides PDF access in the shared footer on every route', () => {
    render(<Footer />)
    const cv = screen.getByRole('link', { name: 'View CV' })
    expect(cv.getAttribute('href')).toBe('/cv/andre-costa-cv.pdf')
    expect(cv.getAttribute('target')).toBe('_blank')
    expect(cv.getAttribute('rel')).toContain('noopener')
  })

  it('identifies Projects as the current navigation item on a case study', () => {
    render(<Header pathname="/projects/deskentra" />)
    const navigation = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(within(navigation).getByRole('link', { name: 'Projects' }).getAttribute('aria-current')).toBe('page')
    expect(within(navigation).getByRole('link', { name: 'Home' }).getAttribute('aria-current')).toBeNull()
  })

  it('keeps main projects on Home and supporting projects in the library', () => {
    const view = render(<Projects />)
    expect(screen.getAllByRole('heading', { level: 3 }).map(item => item.textContent)).toEqual(['Deskentra', 'Vekstoria'])
    expect(screen.queryByText('3D Product Experience')).toBeNull()
    expect(screen.getByRole('link', { name: 'Play demo: Vekstoria' }).getAttribute('href')).toBe('https://vekstoria.vercel.app/')
    view.rerender(<Projects catalogue />)
    expect(screen.getAllByRole('heading', { level: 3 }).map(item => item.textContent)).toEqual(['Deskentra', 'Vekstoria', '3D Product Experience', 'IoT Smart Home Platform'])
  })
})
