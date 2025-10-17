import { Suspense } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { useLoaderData } from "react-router";
import SingleApp2 from "../SingleApp2.jsx/SingleApp2";

const DisplayAllApp = () => {
    const data = useLoaderData();
    console.log(data);
    return (
        <div>
            <h1 className="font-bold text-3xl flex justify-center mt-10">Our All Applications</h1>
            <p className="flex justify-center mt-4 text-[#687683] font-light">Explore All Apps on the Market developed by us. We code for Millions</p>

            <div className="m-10 flex justify-between">
                <p className="text-[#b8cadb] text-xl font-medium">(132) Apps Found</p>
                <div className="relative w-64">
                    {/* Icon */}
                    <IoSearchOutline className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-xl" />

                    {/* Input */}
                    <input
                        type="text"
                        placeholder="Search App"
                        className="w-full border border-gray-300 rounded-sm pl-10 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
            </div>
            <div className="grid grid-cols-4 ">

                <Suspense fallback={<span>Loading..........</span>}>
                    {
                        data.map((eachBook2) => <SingleApp2 key={eachBook2.id} eachBook2={eachBook2}></SingleApp2>)
                    }
                </Suspense>
            </div>
        </div>
    );
};

export default DisplayAllApp;