import { useEffect, useState } from 'react'
import './App.css'
import Tours from './Tours';

const toursData = [
  {
    id: "1",
    name: "Manali Adventure",
    price: "15000",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400",
    info: "Explore the beautiful mountains of Manali with adventure sports, scenic views, and cozy stays."
  },
  {
    id: "2",
    name: "Goa Beach Escape",
    price: "12000",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400",
    info: "Relax on sunny beaches, enjoy nightlife and water sports."
  },
  {
    id: "3",
    name: "Kerala Backwaters",
    price: "18000",
    image: "https://images.unsplash.com/photo-1506461883276-594a12b11cf3?w=400",
    info: "Experience serene backwaters and houseboats in Kerala."
  },
  {
    id: "4",
    name: "Leh Ladakh Trip",
    price: "25000",
    image: "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?w=400",
    info: "Ride through rugged terrains and explore monasteries."
  },
  {
    id: "5",
    name: "Jaipur Heritage Tour",
    price: "10000",
    image: "https://images.unsplash.com/photo-1599661046827-dacde6976549?w=400",
    info: "Discover forts, palaces, and vibrant culture."
  },
  {
    id: "6",
    name: "Rishikesh Camping",
    price: "8000",
    image: "https://images.unsplash.com/photo-1593642532973-d31b6557fa68?w=400",
    info: "Enjoy camping, rafting, and yoga retreats."
  },
  {
    id: "7",
    name: "Andaman Islands",
    price: "30000",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=400",
    info: "Crystal clear waters and white sandy beaches."
  },
  {
    id: "8",
    name: "Shimla Hills",
    price: "9000",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=400",
    info: "A peaceful hill station with scenic beauty."
  },
  {
    id: "9",
    name: "Udaipur Lakes",
    price: "14000",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=400",
    info: "City of lakes with romantic boat rides."
  },
  {
    id: "10",
    name: "Kashmir Valley",
    price: "22000",
    image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=400",
    info: "Snow-capped mountains and valleys."
  },
  {
    id: "11",
    name: "Darjeeling Tea Tour",
    price: "13000",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400",
    info: "Tea gardens and mountain views."
  },
  {
    id: "12",
    name: "Coorg Coffee Estate",
    price: "11000",
    image: "https://images.unsplash.com/photo-1508780709619-79562169bc64?w=400",
    info: "Coffee plantations and waterfalls."
  },
  {
    id: "13",
    name: "Ooty Hill Station",
    price: "10500",
    image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=400",
    info: "Cool climate and scenic train rides."
  },
  {
    id: "14",
    name: "Spiti Valley",
    price: "27000",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=400",
    info: "Remote Himalayan desert landscapes."
  },
  {
    id: "15",
    name: "Agra Taj Visit",
    price: "7000",
    image: "https://images.unsplash.com/photo-1505739998589-00fc191ce01d?w=400",
    info: "Visit the iconic Taj Mahal."
  }
];


function App() {
  const [loading, setLoading] = useState(false);
  const [tours, setTours] = useState([])

  function fetchTours() {
    setLoading(true);
    setTimeout(() => {
      setTours(toursData);
      setLoading(false);
    }, 1000)
  }

  useEffect(() => {
    fetchTours();
  }, [])

  return (
    <>
      {
        loading ? <h1>Loading...</h1> : <Tours tours={tours} setTours={setTours} fetchTours={fetchTours} />
      }
    </>
  )
}

export default App