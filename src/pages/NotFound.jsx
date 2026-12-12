import { Link } from "react-router-dom";

export const NotFound = () => (
  <section className="container flex flex-col items-center gap-4 py-40 text-center">
    <h1 className="text-5xl font-bold herotext_color">404</h1>
    <p className="herotext_color text-xl">This page doesn't exist.</p>
    <Link to="/" className="rounded px-6 py-3 text-white bg-blue-950">Back to home</Link>
  </section>
);
