import { useLoaderData, useParams } from "react-router";
import { Bar, BarChart, Tooltip, XAxis, YAxis } from 'recharts';
import Dowloads from '../../assets/icon-downloads.png';
import Ratings from '../../assets/icon-ratings.png';
import Review from '../../assets/icon-review.png';
import { addStoreDB } from "../../utilities/addToDB";
const AppDetails = () => {
    const { id } = useParams();
    const appId = parseInt(id);
    const data = useLoaderData();
    const singleAppData = data.find(app => app.id === appId);



    const { title, image, companyName, downloads, ratingAvg, reviews, size, ratings } = singleAppData;

   

    const handleMarkAsDownload = id =>{
        addStoreDB(id);
    }
    return (
        <div className="mt-8 ml-12 mb-8">
            <div className="flex gap-6">
                <img src={image} alt="" className="w-60 h-60 border border-gray-300 rounded-sm p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-amber-100" />

                <div>
                    <p className="font-bold text-xl">{title} : {companyName}</p>
                    <p className="font-light text-gray-400">Developed by <span className="text-purple-600">productive.io</span></p>
                    <p className="w-[1200px] h-[0.5px] bg-gray-400 mt-5"></p>

                    <div className="flex gap-12 mt-4">
                        <div className="mt-1 gap-1">
                            <img src={Dowloads} alt="" />
                            <p>Downloads</p>
                            <p>{downloads}</p>
                        </div>
                        <div className="mt-1 gap-1">
                            <img src={Ratings} alt="" />
                            <p>Average Ratings</p>
                            <p>{ratingAvg}</p>
                        </div>
                        <div className="mt-1 gap-1">
                            <img src={Review} alt="" />
                            <p>Total Reviews</p>
                            <p>{reviews}</p>
                        </div>
                    </div>

                    <button onClick={()=>handleMarkAsDownload(id)} className="btn bg-emerald-500 mt-4">Install Now (<span>{size}</span> MB)</button>

                </div>

            </div>

            <p className="w-full h-[0.5px] bg-gray-400 mt-5"></p>
            <p className="font-bold">Ratings</p>


            <BarChart
                layout="vertical"
                width={800}
                height={300}
                data={ratings}
                margin={{ top: 20, right: 30, left: 60, bottom: 20 }}
            >
                
                <XAxis dataKey="count" />
                <YAxis dataKey="name" type="category" reversed/>
                <Tooltip />
                <Bar
                    dataKey="count"
                    fill="#FF9900"
                    barSize={30}
                    radius={[6, 6, 6, 6]} // Rounded corners
                />
            </BarChart>


        </div>
    );
};

export default AppDetails;  