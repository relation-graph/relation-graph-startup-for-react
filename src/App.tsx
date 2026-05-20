import { RGProvider } from '@relation-graph/react';
import MyGraph from './MyGraph';

const App = () => (
  <RGProvider>
    <MyGraph />
  </RGProvider>
);

export default App;

