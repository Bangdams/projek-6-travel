import { Banner } from "./Banner/Banner";
import { Navbar } from "./Navbar/Navbar";

export function Layout() {
  return (
    <>
      <div className="px-20 pb-20">
        {/* Navbar */}
        <Navbar />

        {/* banner content */}
        <Banner />

        {/* Categori */}
        <h2 className="text-3xl font-semibold pt-30">Categories</h2>
        <p>h</p>
      </div>
    </>
  );
}
