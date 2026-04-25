import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css'
import StatusItem from './StatusItem'

function App() {
  const itens = [
    {
      titulo: 'Open Telemetry',
      texto: 'Sucesso',
      tempo: '20s',
      status: 'Sucesso',
      icone: 'fa-solid fa-circle-check'
    },
    {
      titulo: 'Testes',
      texto: 'Não Executado',
      tempo: '1s',
      status: 'Não Executado',
      icone: 'fa-solid fa-circle-chevron-right'
    },
    {
      titulo: 'Build',
      texto: 'Falha',
      tempo: '5min',
      status: 'Falha',
      icone: 'fa-solid fa-circle-xmark'
    }
  ]

  return (
    <div className="container">
      {itens.map((item, index) => (
        <StatusItem key={index} item={item} />
      ))}
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)