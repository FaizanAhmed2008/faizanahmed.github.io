import { about, profile } from './data/portfolio'

function App() {
  return (
    <main style={{ padding: '2rem', color: '#f5f7ff', fontFamily: 'system-ui, sans-serif', lineHeight: 1.6 }}>
      <h1>{profile.name}</h1>
      <p>{profile.tagline}</p>
      <p>{about.summary}</p>
    </main>
  )
}

export default App
