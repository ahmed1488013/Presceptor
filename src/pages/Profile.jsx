import { useState } from "react";
import { assets } from "../assets/assets_frontend/assets";
import prof from '../assets/assets_frontend/IMG-20240722-WA0030.jpg'

const Profile = () => {
  const [userData, setUserData] = useState({
    name: "Ahmed Hamada",
    image: assets.profile_pic,
    email: "ah6256232gmail.com",
    phone: "+20 109 537 4396",
    Adrees: {
      line1: "57th Croos, Richmond",
      line2: "Circle, Church Road, London",
    },
    gender: "male",
    dob: "2001-08-07",
  });
  const [isEdit, setIsEdit] = useState(false);
  return (
    <div className="max-w-lg flex flex-col gap-2 text-sm">
      <img className="w-36 rounded" src={prof} alt="" />
      {isEdit ? (
        <input
          className="bg-gray-50 text-3xl font-medium max-w-60 mt-4 border border-gray-200 px-2 py-1 rounded"
          type="text"
          value={userData.name}
          onChange={(e) =>
            setUserData((prev) => ({ ...prev, name: e.target.value }))
          }
        />
      ) : (
        <p className="font-medium text-3xl text-neutral-800 mt-4">
          {userData.name}
        </p>
      )}
      <hr className="bg-zinc-400 h-[1px] border-none" />
      <div>
        <p className="uppercase text-neutral-500 underline mt-4">
          contact information
        </p>
        <div className="grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700">
          <p className="font-medium">Email id:</p>
          <p className="text-blue-500">{userData.email}</p>
          <p className="font-medium">Phone:</p>
          {isEdit ? (
            <input
              className="border bg-gray-100 max-w-52 border-gray-200 px-2 py-1 rounded"
              type="text"
              value={userData.phone}
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, phone: e.target.value }))
              }
            />
          ) : (
            <p className="text-blue-400">{userData.phone}</p>
          )}
          <p className="font-medium">Adrees:</p>
          {isEdit ? (
            <p>
              <input
                className="border bg-gray-50 border-gray-200 px-2 py-1 rounded mb-1"
                type="text"
                value={userData.Adrees.line1}
                onChange={(e) =>
                  setUserData((prev) => ({
                    ...prev,
                    Adrees: { ...prev.Adrees, line1: e.target.value },
                  }))
                }
              />
              <input
                className="border bg-gray-50 border-gray-200 px-2 py-1 rounded"
                type="text"
                value={userData.Adrees.line2}
                onChange={(e) =>
                  setUserData((prev) => ({
                    ...prev,
                    Adrees: { ...prev.Adrees, line2: e.target.value },
                  }))
                }
              />
            </p>
          ) : (
            <p className="text-gray-500">
              {userData.Adrees.line1}
              <br />
              {userData.Adrees.line2}
            </p>
          )}
        </div>
      </div>
      <div>
        <p className="capitalize  text-neutral-500 underline mt-4">
          basic information
        </p>
        <div className="grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700">
          <p className="font-medium">Gender:</p>
          {isEdit ? (
            <select
              className="max-w-20 bg-gray-100"
              value={userData.gender}
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, gender: e.target.value }))
              }>
              <option value="Male">Male</option>
              <option value="Famale">Famale</option>
            </select>
          ) : (
            <p className="text-gray-400">{userData.gender}</p>
          )}
          <p className="font-medium">Birthday:</p>
          {isEdit ? (
            <input
            className="max-w-28 bg-gray-100"
              type="date"
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, dob: e.target.value }))
              }
              value={userData.dob}
            />
          ) : (
            <p className=" text-gray-400">{userData.dob}</p>
          )}
        </div>
      </div>
      <div className="mt-10">
        {isEdit ? (
          <button className="border border-primary px-8 py-2 rounded-sm hover:bg-primary transition-all hover:text-white hover:rounded-full" onClick={() => setIsEdit(false)}>Save information</button>
        ) : (
          <button className="border border-primary px-8 py-2 rounded-sm hover:bg-primary transition-all hover:text-white hover:rounded-full" onClick={() => setIsEdit(true)}>Edit</button>
        )}
      </div>
    </div>
  );
};

export default Profile;
