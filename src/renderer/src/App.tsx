import { TabBar } from './components/layout/TabBar';
import { ControlBar } from './components/layout/ControlBar';
import { NexusHome } from './pages/NexusHome';

function App(): React.JSX.Element {
  return (
    <div className="flex h-screen w-screen bg-nexus-bg overflow-hidden flex-col">
      <TabBar />
      <ControlBar />
<<<<<<< HEAD

=======
      
>>>>>>> 1fd61dbbb542982677fc7b7a637058427bdd7aef
      <main className="flex-1 flex flex-col relative overflow-hidden">
        <NexusHome />
      </main>
    </div>
  )
}

export default App
