import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'


function App() {


  const [trips, setTrips] = useState([{
    destination: "Maui",
    year: "2027"
  },
  {
    destination: "Monterey",
    year: "2026"
  }]
)

  const[formData, setFormData] = useState(
    {
      destination: "",
      year: ""
    }
    )

    function handleSubmit(event) {
      event.preventDefault()

      setTrips([...trips, formData])

      setFormData({
        destination: "",
        year: ""
      })

    }

  return (
    <main>
      <h1>React Destination Changer</h1>

    <form onSubmit={handleSubmit}>
    <input
    type="text"
    value={formData.destination}
    onChange={(event) =>
      setFormData({
      ...formData,
      destination: event.target.value
    })
  }
  placeholder="Enter destination"
/>
      <input
  type="number"
  value={formData.year}
  onChange={(event) =>
    setFormData({
      ...formData,
      year: event.target.value
    })
  }
  placeholder="Enter year"
/>


      <button type='submit'> Update Trip </button>
  </form>
      <h2>Latest Trips</h2>

      {trips.map((trip) => (
        <div key= {trip.id}>
          <h3>{trip.destination}</h3>
          <p>Year: {trip.year}</p>
        </div>))}
      



      
     

    </main>
  )

 
}

export default App
