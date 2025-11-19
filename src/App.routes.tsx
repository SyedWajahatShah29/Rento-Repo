import {
  BrowserRouter,
  createBrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Termsandcondition from "./pages/Termsandcondition";
import Pricing from "./pages/Pricing";
import Privacypolicy from "./pages/Privacypolicy";
export const routes = createBrowserRouter([
  {
    index: true,
    element: <Navigate to="contact-us" />,
  },

  {
    path: "contact-us",
    element: <Contact />,
  },
  {
    path: "about-us",
    element: <About />,
  },

  {
    path: "terms&conditions",
    element: <Termsandcondition />,
  },

  {
    path: "pricing",
    element: <Pricing />
  },
]);

export const MyRoutes = () => (
  <BrowserRouter>
    <Routes>
      <Route index element={<Navigate to="contact-us" />} />
      <Route path="contact-us" element={<Contact />} />
      <Route path="about-us" element={<About />} />
      <Route path="terms&conditions" element={<Termsandcondition />} />
      <Route path="pricing" element={<Pricing />}/>
      <Route path="privacy&policy" element={<Privacypolicy />}></Route>
    </Routes>
  </BrowserRouter>
);
