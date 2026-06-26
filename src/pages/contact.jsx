import { assets } from "../assets/assets_frontend/assets"

const Contact = () => {
  return (
    <div>
      <div className="text-center text-2xl pt-10 text-gray-500">
        <p className="uppercase">contact <span className="text-gray-800 font-medium">us</span></p>
      </div>
      <div className="my-10 flex flex-col justify-center md:flex-row gap-10 mb-28 text-sm">
        <img className="w-full max-w-[360px]" src={assets.contact_image} alt="" />
        <div className=" flex flex-col gap-6 items-start justify-center">
          <p className="uppercase font-semibold text-lg text-gray-600">our office</p>
          <p className="text-gray-500">54709 williams station <br /> suit 350, washington, USA</p>
          <p className="text-gray-500">Tel: +20 109 537 4396 <br /> Email:ah625634@gmail.com</p>
          <p className="capitalize font-semibold text-lg text-gray-600">carrers at prscripto</p>
          <p className="text-gray-500">learn more about our teams and job openeings</p>
          <button className="capitalize border border-black px-8 py-4 text-sm hover:bg-black hover:rounded-lg hover:text-white transition-all duration-500">explor job</button>
        </div>
      </div>
    </div>
  )
}

export default Contact
