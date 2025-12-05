import React from 'react'
import Form from './components/Form'
import List from './components/List'
import Header from './components/Header'
const App = () => {
  return (
    <div className='min-h-screen'>
      <Header/>
      <Form/>
      <List/>
    </div>
  )
}

export default App