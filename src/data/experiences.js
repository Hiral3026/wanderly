import { Palmtree, Mountain, Landmark, Gem } from 'lucide-react'
const u = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=75`
export const experiences = [
 { key:'beach', title:'Beach Escapes', icon:Palmtree, text:'Relax on pristine shores and discover coastal gems.', img:u('photo-1507525428034-b723cf961d3e') },
 { key:'mountain', title:'Mountain Adventures', icon:Mountain, text:'For those who seek higher, wilder experiences.', img:u('photo-1464822759023-fed622ff2c3b') },
 { key:'cultural', title:'Cultural Journeys', icon:Landmark, text:'Immerse in rich traditions, history and local life.', img:u('photo-1480796927426-f609979314bd') },
 { key:'luxury', title:'Luxury Getaways', icon:Gem, text:'Extraordinary stays and curated travel experiences.', img:u('photo-1566073771259-6a8506099945') }
]
