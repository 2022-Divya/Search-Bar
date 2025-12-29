import { useState } from 'react';
import './App.css';
import image1 from "./assets/Images/image1.jpg"
import { SearchBars } from "./components/SearchBars";
import { SearchResultsList } from './components/SearchResultsList';


function App() {
  const [results,setResults] = useState([]);
  return (
    <div className="App">
       <div className='image-container'>
       <img src={image1}/>
      </div>
      <div className='search-bar-container'>
      <SearchBars setResults={setResults}/>
      <SearchResultsList results={results}/>
    </div>
      
    </div>
  );
}

export default App;
