import { createBrowserRouter } from "react-router-dom";

const Placeholder = ({ title }: { title: string }) => (
  <main className="flex min-h-screen items-center justify-center bg-neutral-950 text-white">
    <h1 className="text-4xl font-semibold">{title}</h1>
  </main>
);

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Placeholder title="Home" />,
  },
  {
    path: "/projects",
    element: <Placeholder title="Projects" />,
  },
  {
    path: "/activity",
    element: <Placeholder title="Activity" />,
  },
  {
    path: "/admin",
    element: <Placeholder title="Admin" />,
  },
  {
    path: "*",
    element: <Placeholder title="404 - Not Found" />,
  },
]);