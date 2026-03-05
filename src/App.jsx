import { useState } from "react";
import SearchBar from "./components/SearchBar";
import searchImages from "./api/api";
import ImageList from "./components/ImageList";

export default  function App() {
        const [images, setImages] = useState([]);

       const handleSubmit = async (term) => {
             const result = await searchImages(term);
             setImages(result);
       }
      return (
           <>
                <div className="">
                        <SearchBar onSubmit={handleSubmit} />
                        <ImageList images={images} />
                </div>
           </>
      )
}