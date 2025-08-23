import React from 'react';
import { Provider } from 'react-redux';
import RootNavigator from './src/navigation/AppNavigator';
import { store } from './src/store';

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <RootNavigator />
    </Provider>
  );
};

export default App;
