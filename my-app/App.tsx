import { useState, useEffect } from 'react'
import { getXrplClient } from './src/xrpl-client'

function App() {
  const [connected, setConnected] = useState(false)

  useEffect(() => {
    const client = getXrplClient()
    
    client.connect().then(() => {
      setConnected(true)
      console.log('Connected to XRPL')
    })

    return () => {
      client.disconnect()
    }
  }, [])

  return (
    <div>
      <h1>My XRPL App</h1>
      <p>Status: {connected ? '✅ Connected' : '⏳ Connecting...'}</p>
    </div>
  )
}

export default App
