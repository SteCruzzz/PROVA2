import './App.css';
import StatusItem from './StatusItem';

const itens = [
  {
    titulo: 'Open Telemetry',
    status: 'Sucesso',
    tempo: '20s',
    tipo: 'sucesso'
  },
  {
    titulo: 'Testes',
    status: 'Não Executado',
    tempo: '1s',
    tipo: 'nao-executado'
  },
  {
    titulo: 'Build',
    status: 'Falha',
    tempo: '5min',
    tipo: 'falha'
  }
];

function App() {
  return (
    <div className="container">
      {itens.map((item, index) => (
        <StatusItem key={index} item={item} />
      ))}
    </div>
  );
}

export default App;