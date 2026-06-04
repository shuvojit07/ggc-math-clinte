import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <h1 className="text-5xl font-bold">
        404
      </h1>

      <Link
        to="/"
        className="mt-5 inline-block bg-blue-600 text-white px-5 py-2 rounded"
      >
        Back Home
      </Link>
    </div>
  );
}