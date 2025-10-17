import { useLoaderData } from "react-router";
import Bannner from "../../Components/Banner/Bannner";
import HeroApp from "../HeroApp/HeroApp";

const Home = () => {
    const data = useLoaderData();
    console.log(data);
    return (
        <div>
           <Bannner></Bannner>
           <HeroApp data={data}></HeroApp>
        </div>
    );
};

export default Home;