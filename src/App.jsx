import { useState } from 'react'
import Counter from './components/counter/counter'
import Login from './components/login/login'
import CounterProvider from './context/CounterProvider'
import { store } from './store/counterstore';
import { Provider } from 'react-redux'

function App() {
  
  return (
    <>
      <Provider store={store}>
        <h1>React App</h1>
        <Login />
        <CounterProvider>
          <Counter />
        </CounterProvider>
      </Provider>
    </>
  )
}

export default App
