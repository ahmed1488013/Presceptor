import { assets } from "../assets/assets_frontend/assets";
import {useNavigate} from 'react-router-dom'

const Footer = () => {
  const navigate = useNavigate();
  return (
    <div className="md:mx-10">
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
        {/* first */}
        <div>
          <img className="mb-5 w-40" src={assets.logo} alt="" />
          <p className="w-full md:w-2/3 text-gray-600 leading-6">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus
            et ut eligendi. Repellendus consequatur libero quis! Illo
            voluptatibus cupiditate quibusdam aspernatur amet provident cum
            voluptatem atque deleniti dolor, perferendis quaerat.
          </p>
        </div>
        {/* second */}
        <div>
          <p className="uppercase text-xl font-medium mb-5">company</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li onClick={()=>{navigate('/'); scrollTo(0,0)}} className="cursor-pointer capitalize">home</li>
            <li onClick={()=>{navigate('/about'); scrollTo(0,0)}} className="cursor-pointer capitalize">about us</li>
            <li onClick={()=>{navigate('/contact'); scrollTo(0,0)}} className="cursor-pointer capitalize">contact us</li>
            <li  className="cursor-pointer capitalize">privacy policy</li>
          </ul>
        </div>
        {/* last */}
        <div>
          <p className="uppercase text-xl font-medium mb-5">get in touch</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li className="cursor-pointer">+20 109 537 4396</li>
            <li className="cursor-pointer">ah625634@gmail.com</li>
          </ul>
        </div>
      </div>
      {/* copyright */}
      <div>
        <hr />
        <p className="capitalize py-5 text-sm text-center">Copyright 2024@ prescripto - All right reserved</p>
      </div>
    </div>
  );
};

export default Footer;
