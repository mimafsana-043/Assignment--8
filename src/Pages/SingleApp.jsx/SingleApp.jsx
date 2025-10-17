import { FaStar } from "react-icons/fa6";
import { MdOutlineFileDownload } from "react-icons/md";
import { Link } from "react-router";
const SingleApp = ({ eachBook }) => {
    // console.log(eachBook);

    const { title, companyName, ratingAvg, downloads, image,id } = eachBook;


    return (

        <Link to={`/appDetails/${id}`}>
            <div className="m-10">
                <div className="card bg-base-100 w-80 shadow-sm border border-gray-300 rounded-xl">
                    <figure>
                        <img
                            src={image}
                            alt="Shoes" className="w-32 h-48 p-2 " />
                    </figure>
                    <div className="card-body">

                        <p>{title} : {companyName}</p>
                        <div className="card-actions flex justify-between">
                            <div className="badge badge-outline"><MdOutlineFileDownload />{downloads}</div>
                            <div className="badge badge-outline"><FaStar />{ratingAvg}</div>
                        </div>
                    </div>
                </div>
            </div>
        </Link>

    );
};

export default SingleApp;