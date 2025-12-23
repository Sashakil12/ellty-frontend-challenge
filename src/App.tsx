import { PageSelector } from './components';

function App() {
  const handleDone = (selectedPages: string[]) => {
    console.log('Selected pages:', selectedPages);
  };

  return <PageSelector onDone={handleDone} />;
}

export default App;
