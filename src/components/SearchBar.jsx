import "../css/main.css";
import { useState } from "react";

export default function SearchBar({ onSubmit }) {
      const [term, setTerm] = useState();

      const handleSubmit = (e) => {
            e.preventDefault();
           onSubmit(term);
      }

      const handleChange = (event) => {
            setTerm(event.target.value);
      }

    return (
          <>
             <div className="search-bar">
                <form onSubmit={handleSubmit}>
                     <label htmlFor="search">Enter Search</label>
                    <input id='search' type="text" onChange={handleChange} value={term} />
                </form>
             </div>
          </>
    )
}