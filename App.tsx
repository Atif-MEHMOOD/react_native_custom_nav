import React from 'react';
import { Provider } from 'react-redux';
import RootNavigator from './src/navigation/AppNavigator';
import { store } from './src/navigation/store/store';

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <RootNavigator />
    </Provider>
  );
};

export default App;
