import axios from "./AxiosConfig";

class MarketService {

    async all() {
        try {
            const response = await axios.get("/stocks/all");
            return response.data;  
        } catch (error) {
            throw error; 
        }
    }

}

export default new MarketService();

