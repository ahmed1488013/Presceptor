import { Link } from "react-router-dom";
import { specialityData } from "../assets/assets_frontend/assets";

const Speciality = () => {
  return (
    <div className="flex flex-col items-center gap-4 py-16 text-gray-800" id="speciality" >
      <h1 className="capitalize text-3xl font-medium ">find by speciality</h1>
      <p className=" sm:w-1/3 text-center text-sm ">
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nostrum
        veritatis facilis, culpa ut dolor nemo .
      </p>
      <div className="flex sm:justify-center gap-4 pt-5 w-full overflow-scroll">
        {specialityData.map((item, index) => {
          return (
            <Link onClick={()=>scrollTo(0,0)} className="flex flex-col items-center text-xs cursor-pointer flex-shrink-0 hover:translate-y-[-10px] duration-500" key={index} to={`/doctors/${item.speciality}`}>
              <img className="w-16 sm:w-2/4 mb-2" src={item.image} alt="" />
              <p >{item.speciality}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Speciality;
