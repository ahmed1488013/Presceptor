import { assets } from "../assets/assets_frontend/assets";

const About = () => {
  return (
    <div>
      <div className="text-center text-2xl pt-10 tex text-gray-500">
        <p className="uppercase">
          about <span className="text-gray-700 font-medium">us</span>
        </p>
      </div>
      <div className="my-10 flex flex-col md:flex-row gap-12">
        <img className="w-full md:max-w-[360px]" src={assets.about_image} alt="" />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600">
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Vero
            ratione fuga magnam quas nesciunt? At eligendi ipsum voluptate
            incidunt, quibusdam a cupiditate exercitationem consequuntur, eos,
            qui rerum hic neque natus.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque
            asperiores quisquam fugiat officia quos saepe, nisi repellendus nam,
            sint aliquid fuga! Itaque nostrum suscipit perspiciatis alias, iste
            ipsum fugiat amet.
          </p>
          <b className="capitalize text-gray-800">our vision</b>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda
            repudiandae nemo dignissimos eius exercitationem ratione ipsa odio
            minima porro, autem magnam qui, ullam, impedit accusantium aperiam
            similique sed. Debitis, doloribus.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
