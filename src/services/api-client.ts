import axios from "axios";

const apiClient = axios.create({
    baseURL: 'https://api.rawg.io/api',
    params: {
        key: '1f86cbfb31b24e3c906ad4f08174e931'
    }
});

export default apiClient;