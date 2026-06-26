import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { Flip } from "react-awesome-reveal";

const Doctors = () => {
  const { spicality } = useParams();
  const { doctors } = useContext(AppContext);
  const [fliterDoc, setFilterDoc] = useState([]);
  const [showFilter, setShoeFilter] = useState(false);
  const navigate = useNavigate();
  const ApplayFilter = () => {
    if (spicality) {
      setFilterDoc(doctors.filter((doc) => doc.speciality === spicality));
    } else {
      setFilterDoc(doctors);
    }
  };

  useEffect(() => {
    ApplayFilter();
  }, [doctors, spicality]);

  return (
    <div>
      <p className="text-gray-600">
        Lorem ipsum, dolor sit amet consectetur adipisicing elit.
      </p>
      <div className="flex flex-col sm:flex-row items-start gap-5 mt-5">
        <button
          className={`py-1 px-3 border rounded text-sm transition-all ${
            showFilter ? "bg-primary text-white" : ""
          }`}
          onClick={() => setShoeFilter((prev) => !prev)}>
          Filter
        </button>
        <div
          className={`flex flex-col gap-4 text-sm text-gray-600 ${
            showFilter ? "flex" : "hidden sm:flex"
          }`}>
          <p
            onClick={() =>
              spicality === "General physician"
                ? navigate("/doctors")
                : navigate("/doctors/General physician")
            }
            className={` capitalize w-[94vw] sm:w-auto py-1.5 pl-3 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
              spicality === "General physician"
                ? "bg-indigo-100 text-black"
                : ""
            }`}>
            General physician
          </p>
          <p
            onClick={() =>
              spicality === "Gynecologist"
                ? navigate("/doctors")
                : navigate("/doctors/Gynecologist")
            }
            className={` capitalize w-[94vw] sm:w-auto py-1.5 pl-3 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
              spicality === "Gynecologist" ? "bg-indigo-100 text-black" : ""
            }`}>
            Gynecologist
          </p>
          <p
            onClick={() =>
              spicality === "Dermatologist"
                ? navigate("/doctors")
                : navigate("/doctors/Dermatologist")
            }
            className={` capitalize w-[94vw] sm:w-auto py-1.5 pl-3 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
              spicality === "Dermatologist" ? "bg-indigo-100 text-black" : ""
            }`}>
            Dermatologist
          </p>
          <p
            onClick={() =>
              spicality === "Pediatricians"
                ? navigate("/doctors")
                : navigate("/doctors/Pediatricians")
            }
            className={` capitalize w-[94vw] sm:w-auto py-1.5 pl-3 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
              spicality === "Pediatricians" ? "bg-indigo-100 text-black" : ""
            }`}>
            Pediatricians
          </p>
          <p
            onClick={() =>
              spicality === "Neurologist"
                ? navigate("/doctors")
                : navigate("/doctors/Neurologist")
            }
            className={` capitalize w-[94vw] sm:w-auto py-1.5 pl-3 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
              spicality === "Neurologist" ? "bg-indigo-100 text-black" : ""
            }`}>
            Neurologist
          </p>
          <p
            onClick={() =>
              spicality === "Gastroenterologist"
                ? navigate("/doctors")
                : navigate("/doctors/Gastroenterologist")
            }
            className={` capitalize w-[94vw] sm:w-auto py-1.5 pl-3 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
              spicality === "Gastroenterologist"
                ? "bg-indigo-100 text-black"
                : ""
            }`}>
            Gastroenterologist
          </p>
        </div>
        :
        <div className="w-full grid grid-cols-auto gap-4 gap-y-6 ">
          {fliterDoc.map((item, index) => {
            return (
              <Flip key={index}>
                <div
                  onClick={() => {
                    navigate(`/appointment/${item._id}`);
                    scrollTo(0, 0);
                  }}
                  className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500"
                  key={index}>
                  <img className="bg-blue-50" src={item.image} alt="" />
                  <div className="p-4">
                    <div className="flex items-center gap-2 text-sm text-center text-green-500">
                      <p className="w-2 h-2 bg-green-500 rounded-full"></p>
                      <p className="capitalize">avilable</p>
                    </div>
                    <p className="text-gray-900 text-lg font-medium">
                      {item.name}
                    </p>
                    <p className="text-gray-600 text-sm">{item.speciality}</p>
                  </div>
                </div>
              </Flip>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Doctors;
