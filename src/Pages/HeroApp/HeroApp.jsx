import { Suspense } from "react";
import { Link } from "react-router";
import SingleApp from "../SingleApp.jsx/SingleApp";


const HeroApp = ({ data }) => {

    
    // useEffect(()=>{
    //     fetch("AppData.json")
    //     .then(res => res.json())
    //     .then(data=>{
    //         setAllApp(data);
    //     })
    // },[])
    return (
        <div>
            <div className="grid grid-cols-4 ">

                <Suspense fallback={<span>Loading..........</span>}>
                    {
                        data.map((eachBook) => <SingleApp key={eachBook.id} eachBook={eachBook}></SingleApp>)
                    }
                </Suspense>
            </div>
            <Link to={ '/apps'}>
             <div className=" flex items-center justify-center mt-5 mb-5">
                    <button className="btn bg-gradient-to-r from-purple-600 to-violet-500">Show All</button>
            </div>
            </Link>
           
            
        </div>

    );
};

export default HeroApp;