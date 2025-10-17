import { FaAppStoreIos, FaGooglePlay } from "react-icons/fa";
import Hero from "../../assets/hero.png";
const Bannner = () => {
    return (
        <div>
            <p className="text-[#d2dbe4] text-5xl text-center mt-8 font-medium">We Build <br /><span className="font-bold text-purple-600">Productive</span> Apps</p>
            <p className="text-[#627382] text-center mt-5">At HERO.IO , we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.<br /> Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
            <div className="flex items-center justify-center gap-3 mt-5">
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-400 rounded-lg hover:bg-gray-100 transition">
                    <FaGooglePlay className="text-green-600 text-xl" />
                    <span className="font-medium">Google Play</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-400 rounded-lg hover:bg-gray-100 transition">
                    <FaAppStoreIos className="text-blue-500 text-xl" />
                    <span className="font-medium">App Store</span>
                </button>
            </div>
            <div className="flex items-center justify-center mt-10">
                <img src={Hero} alt="" className="h-full w-[550px]" />
            </div>

            <div className="bg-[linear-gradient(90deg,#7f00ff,#8e2de2)]  w-full h-[280px] mt-1">
                <p className="font-bold text-3xl flex text-center justify-center pt-10">Trusted by Millions, Built for You</p>
                <div className="flex justify-around mt-8">
                    <div>
                        <p>Total Downloads</p>
                        <p className="font-bold text-5xl">29.6M</p>
                        <p>21% more than last month</p>
                    </div>
                    <div>
                        <p>Total Reviews</p>
                        <p className="font-bold text-5xl">906K</p>
                        <p>46% more than last month</p>
                    </div>
                    <div>
                        <p>Active Apps</p>
                        <p className="font-bold text-5xl">132+</p>
                        <p>31 more will Launch</p>
                    </div>
                </div>
            </div>
            {/* display section */}
            <div>
                <h1 className="font-bold text-4xl flex text-center justify-center mt-12">Trending Apps</h1>
                <p className="text-[#627382] flex text-center justify-center mt-4">Explore All Trending Apps on the Market developed by us</p>
               
            </div>

           

        </div>
    );
};

export default Bannner;