import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App";
import { ContextProvider } from "./context/Store";
import { Loader } from "./components/ui/Loader";

const page = (name) => lazy(() => import(`./pages/${name}.jsx`).then((m) => ({ default: m[name] })));
const Home = page("Home");
const About = page("About");
const Services = page("Services");
const Resume = page("Resume");
const ProjectsPage = page("Projects");
const Blogs = page("Blogs");
const BlogDetail = page("BlogDetail");
const Contact = page("Contact");
const NotFound = page("NotFound");

const wrap = (el) => <Suspense fallback={<Loader />}>{el}</Suspense>;

const router = createBrowserRouter([
  {
    path: "/",
    element: <ContextProvider><App /></ContextProvider>,
    children: [
      { index: true, element: wrap(<Home />) },
      { path: "about", element: wrap(<About />) },
      { path: "services", element: wrap(<Services />) },
      { path: "resume", element: wrap(<Resume />) },
      { path: "projects", element: wrap(<ProjectsPage />) },
      { path: "blogs", element: wrap(<Blogs />) },
      { path: "blogs/:id", element: wrap(<BlogDetail />) },
      { path: "contact", element: wrap(<Contact />) },
      { path: "*", element: wrap(<NotFound />) },
    ],
  },
]);

export const Router = () => <RouterProvider router={router} />;
