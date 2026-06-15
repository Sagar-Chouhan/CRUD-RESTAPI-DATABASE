import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="text-center mt-10">
      <h1 className="text-3xl font-bold mb-5">
        Dashboard
      </h1>

      <Link to="/login">
        <button className="bg-blue-500 text-white px-4 py-2 rounded mr-3">
          Login
        </button>
      </Link>

      <Link to="/register">
        <button className="bg-green-500 text-white px-4 py-2 rounded">
          Register
        </button>
      </Link>
    </div>
  );
};

export default Home;