import React, { useState } from 'react'

const App = () => {

  const [title,settitle] = useState('')
  const [detail,setDetail] = useState('')
  const [notes,setNotes] = useState([])

  const submitHandler = (e)=>{
    e.preventDefault()

    const copyNotes = [...notes];

    copyNotes.push({title,detail})

    setNotes(copyNotes);

    settitle('')
    setDetail('')
  }

  const deleteNote = (idx) =>{
     const copyNotes = [...notes]
     copyNotes.splice(idx,1)
     setNotes(copyNotes)
  }

  return (
    <div className='h-screen bg-black lg:flex text-white'>

       <form onSubmit={(e) =>{
        submitHandler(e)
       }} className='flex gap-4 lg:w-1/2 flex-col items-start p-10'>
        <h1 className='text-3xl font-bold'>Add Notes</h1>

        <input 
        type="text"
        placeholder='Enter Notes Heading'
        className='px-5 w-full font-medium py-2 border-2 rounded outline-none'
        value={title}
        onChange={(e) =>{
          settitle(e.target.value)
        }}
        />

        <textarea 
        type="text"
        placeholder='Enter Details here '
        className='px-5 h-32 w-full font-medium py-2 border-2 rounded outline-none'
        value={detail}
        onChange={(e) =>{
          setDetail(e.target.value)
        }}
        />

        <button className='bg-white active:scale-95 font-medium w-full text-black px-5 py-2 rounded outline-none'>Add Notes</button>  
       </form>

       <div className='lg:w-1/2 lg:border-l p-10'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap item-start justify-start gap-5 h-[90%] overflow-auto mt-6'>
         {notes.map(function(elem,idx){

          return <div key={idx} className="flex justify-between flex-col item-start relative h-70 w-55 rounded-xl bg-cover text-black py-8 pt-14 px-6 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">
            <div>
              <h3 className='leading-tight text-2xl font-bold'>{elem.title}</h3>
            <p className='mt-2 leading-tight font-xl text-gray-500'>{elem.detail}</p>
            </div>
            <button onClick={() =>{
              deleteNote(idx)

            }} className='w-full cursor-pointer active:scale-95 bg-red-500 rounded py-1 text-white'>Delete</button>
          </div>

         })}
        </div>
       </div>
    </div>
  )                                                                                                                                                                                                                                                                                                                                              
}

export default App
