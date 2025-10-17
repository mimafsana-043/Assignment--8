import { useEffect, useState } from "react";

const ReadList = () => {
    // const data = useLoaderData();
    // console.log(data);
    const [data, setData] = useState([]);
    useEffect(()=>{
        fetch('AppData.json')
        .then(res=>res.json())
        .then(d=>setData(d))
         console.log(data);
    },[data])
   console.log("Data");
    // useEffect(()=>{
    //     const storeAppData = getStoreApp();
    //     console.log(storeAppData);
    //     const ConvertedStoredBooks = storeAppData.map(id => parseInt(id));
    //     const myReadList = data.filter(app => ConvertedStoredBooks.includes(app.id));
    //     console.log(myReadList)
    // },[data])
    return (
        <div>
           <h1>This is readlist prooo</h1> 
        </div>
    );
};

export default ReadList;