import axios from "axios";

const searchImages = async (term) => {
    const response = await axios.get(`https://api.unsplash.com/search/photos`, {
        headers: {Authorization: 'Client-ID MqHPX7gkn08o9lLutA_OQpU5QPfVL9iVP2mMcrNqvZ0'},
        params: {
             query: term
        }
     }
     );

     return response.data.results;
}

export default searchImages;

//881862
//access key: MqHPX7gkn08o9lLutA_OQpU5QPfVL9iVP2mMcrNqvZ0
//secret-key: YhUyxpjEAH3-Iv1-VD8WkZsilylkUbD819aeEVeP96o