import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold">404 - Not Found</h1>
      <p className="mt-4 text-lg">
        Sorry, the page you are looking for does not exist.
      </p>
      <Link to="/" className="mt-8 px-4 py-2 text-white bg-blue-500 rounded-md">
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;
