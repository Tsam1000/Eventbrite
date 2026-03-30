import { useEffect, useState } from "react"

const useFetch = (url) => {
    const [data, setdata] = useState();
    const [error, seterror] = useState();
    const [loading, setloading] = useState(true);

    useEffect(() => {
        const Fetcher = async () => {
            try{
                const response = await fetch (url);
                if (response.ok){
                    const responseData = await response.json();
                    setdata(responseData);
                } else if (response.status === 404){
                    seterror("Invalid API endpoint url provided");
                } else {
                    seterror("Something went wrong");
                }
            } catch(error){
                const errorVal = error.message;
                seterror = errorVal
            }
            setloading (false);
        }
        Fetcher();
    },[url]);

    return{data, error, loading}
}

export default useFetch;