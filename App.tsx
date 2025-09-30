import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context'; 
import { AppProvider } from './models/ItemModel'; 
import ItemView from './views/ItemView';

const App: React.FC = () => (
  <SafeAreaView style={{ flex: 1 }}>
    <AppProvider>
      <ItemView />
    </AppProvider>
  </SafeAreaView>
);

export default App;