import Banner from "../components/Banner";
import Header from "../components/Header";
import Speciality from "../components/Speciality";
import TopDoctor from "../components/TopDoctor";

const Home = () => {
  return (
    <div>
      <Header />
      <Speciality />
        <TopDoctor />
      <Banner />
    </div>
  );
};

export default Home;
