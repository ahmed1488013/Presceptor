import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets_frontend/assets";
import RelatedDoctors from "../components/RelatedDoctors";
import { Reveal, Zoom } from "react-awesome-reveal";

const Appointment = () => {
  const { docId } = useParams();
  const { doctors, currecySymbol } = useContext(AppContext);
  const dayOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const [docInfo, setDocinfo] = useState(null);
  const [docSlot, setDocSlot] = useState([]);
  const [SlotIndex, setSlotIndex] = useState(0);
  const [SlotTime, setSlotTime] = useState("");

  const fetchDocInfo = async () => {
    const docInfo = doctors.find((doc) => doc._id === docId);
    setDocinfo(docInfo);
  };

  const getAvilableAlots = () => {
    setDocSlot([]);
    //getting current date
    let today = new Date();
    for (let i = 0; i < 7; i++) {
      //getting date wuth Index
      let currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);
      //setting  end time of the date with Index
      let endTime = new Date();
      endTime.setDate(today.getDate() + i);
      endTime.setHours(21, 0, 0, 0);
      //setting Hours
      if (today.getDate() === currentDate.getDate()) {
        currentDate.setHours(
          currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 100
        );
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
      } else {
        currentDate.setHours(10);
        currentDate.setMinutes(0);
      }
      let timeSlots = [];
      while (currentDate < endTime) {
        let formatedTime = currentDate.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });
        //add slots to array
        timeSlots.push({
          datetime: new Date(currentDate),
          time: formatedTime,
        });

        //increment current time by 30 minutes
        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }
      setDocSlot((prev) => [...prev, timeSlots]);
    }
  };
  useEffect(() => {
    fetchDocInfo();
  }, [docInfo, docId]);

  useEffect(() => {
    getAvilableAlots();
  }, [docInfo]);

  useEffect(() => {
    // console.log(docSlot);
  }, [docSlot]);

  return (
    docInfo && (
      <div>
        {/* Details */}
        <Reveal>
          <div className="flex flex-col sm:flex-row gap-4 border border-gray-100  rounded-lg">
            <div>
              <img
                className="bg-primary w-full sm:max-w-72 rounded-lg"
                src={docInfo.image}
                alt=""
              />
            </div>
            <div className="flex-1 border-gray-400 rounded-lg p-8 py-7b bg-white mx-2 sm:mx-0 mt-[-80px] sm:mt-0">
              {/* Doc info */}
              <p className="flex items-center gap-2 text-2xl font-medium text-gray-900">
                {docInfo.name}{" "}
                <img className="w-5" src={assets.verified_icon} alt="" />
              </p>
              <div className="flex items-center gap-2 text-sm mt-1 text-gray-600">
                <p>
                  {docInfo.degree} - {docInfo.speciality}
                </p>
                <button className="py-0.5 px-2 border text-xs rounded-full">
                  {docInfo.experience}
                </button>
              </div>
              {/* Doctor  About */}
              <div className="">
                <p className="capitalize flex items-center gap-1 text-sm font-medium text-gray-900 mt-3">
                  about <img src={assets.info_icon} alt="" />
                </p>
                <p className="text-sm text-gray-500 max-w-[700px] mt-1">
                  {docInfo.about}
                </p>
              </div>
              <p className="capitalize text-gray-500 font-medium mt-4">
                Appointement fee:{" "}
                <span className="text-teal-600">
                  {currecySymbol}
                  {docInfo.fees}
                </span>
              </p>
            </div>
          </div>
        </Reveal>

        {/* Booking Slots */}
        <Zoom>
          <div className="sm:ml-72 sm:pl-4 font-medium text-gray-700">
            <p className="capitalize">booking slots</p>
            <div className="flex gap-3 items-center w-full overflow-x-scroll mt-4">
              {docSlot.length &&
                docSlot.map((item, index) => (
                  <div
                    onClick={() => setSlotIndex(index)}
                    className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${
                      SlotIndex === index
                        ? "bg-primary text-white"
                        : "border border-gray-200"
                    }`}
                    key={index}>
                    <p>{item[0] && dayOfWeek[item[0].datetime.getDay()]}</p>
                    <p>{item[0] && item[0].datetime.getDate()}</p>
                  </div>
                ))}
            </div>
            <div className="flex gap-3 items-center w-full overflow-x-scroll mt-4">
              {docSlot.length &&
                docSlot[SlotIndex].map((item, index) => (
                  <p
                    onClick={() => setSlotTime(item.time)}
                    className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer ${
                      item.time === SlotTime
                        ? "bg-primary text-white"
                        : "text-gray-400 border border-gray-200"
                    }`}
                    key={index}>
                    {item.time.toLowerCase()}
                  </p>
                ))}
            </div>
            <button className="capitalize bg-primary text-white text-sm font-light px-14 py-3 rounded-full my-6">
              book an appointement
            </button>
          </div>
        </Zoom>

        {/* Listing Related Doctors */}
        <RelatedDoctors docId={docId} speciality={docInfo.speciality} />
      </div>
    )
  );
};

export default Appointment;
