import { createContext, useContext, ReactNode } from 'react'
import type { Noticia, BreakingNews, Viral, TemaEncuesta } from '../types'
import db from '../data/db.json'

interface DataContextType {
  noticias:  Noticia[]
  breaking:  BreakingNews[]
  virales:   Viral[]
  encuesta:  TemaEncuesta[]
}

const DataContext = createContext<DataContextType | null>(null)

export function DataProvider({ children }: { children: ReactNode }) {
  return (
    <DataContext.Provider value={{
      noticias: db.noticias as Noticia[],
      breaking: db.breaking as BreakingNews[],
      virales:  db.virales  as Viral[],
      encuesta: db.encuesta as TemaEncuesta[],
    }}>
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used inside DataProvider')
  return ctx
}