import React, { useState } from 'react'

const App = () => {
  var [a,b] = useState(0);
  return (
    <div className='w-full h-screen bg-cyan-900 text-white p-5'>
      <h1 className=' mt-96 ml-auto mr-auto text-6xl'>{a}</h1>
        <button onClick={()=>b(a+1)} className='px-3 py-1 bg-green-500 rounded-md text-xs'>increase</button>
        <button onClick={()=>b(a-1)} className='px-3 py-1 bg-green-500 rounded-md text-xs'>decrease</button>
    </div>
  )
}

export default App
