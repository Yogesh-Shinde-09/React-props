import React from 'react'
import Card from './Components/Card'

const App = () => {
  return (
    <div>
      <Card user="Yogesh" age ={21} img='https://images.unsplash.com/photo-1504805572947-34fad45aed93?auto=format&fit=crop&w=600&q=80
'/>
     <Card user="Haridas" age={21} img='https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80'/>
     <Card user="Shubham" age={23} img='https://images.unsplash.com/photo-1504805572947-34fad45aed93?auto=format&fit=crop&w=600&q=80'/>
    </div>
  )
}

export default App
