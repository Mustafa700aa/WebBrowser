import { TabBar } from './components/layout/TabBar';
import { ControlBar } from './components/layout/ControlBar';
import { NexusHome } from './pages/NexusHome';

function App(): React.JSX.Element {
  return (
    <div className="flex h-screen w-screen bg-nexus-bg overflow-hidden flex-col">
      <TabBar />
      <ControlBar />
      
      <main className="flex-1 flex flex-col relative overflow-hidden">
        <NexusHome />
      </main>
    </div>
  )
}

export default App
