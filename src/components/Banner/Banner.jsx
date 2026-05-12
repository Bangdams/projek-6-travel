import image1 from "../../assets/image2.jpg";
import image2 from "../../assets/image5.jpg";
import image3 from "../../assets/image3.jpg";
import image4 from "../../assets/image4.jpg";
import image5 from "../../assets/image1.jpg";
import { Search } from "lucide-react";

export function Banner() {
  return (
    <div className="grid grid-cols-3 pt-30">
      <div className="col-span-1 w-100">
        <h2 className="text-5xl mb-10 font-semibold">
          Visit The Most{" "}
          <span className="text-blue-800">Beautiful Places In</span> The World
        </h2>

        {/* Deskripsi */}
        <sub className="text-15">
          Discover the world with us. Our travel platform is designed to inspire
          your next adventure, whether you dream of relaxing on pristine
          beaches, exploring vibrant cities, or immersing yourself in
          breathtaking landscapes. We provide curated destinations, personalized
          itineraries, and insider tips to make your journey unforgettable. With
          seamless booking and trusted recommendations, your perfect getaway is
          just a click away. Let us guide you to experiences that create lasting
          memories — because travel is more than a trip, it’s a story waiting to
          be lived.
        </sub>

        <div className="grid grid-cols-4 gap-3 mt-25 text-[13px] font-semibold">
          <div>
            <p className="ml-1 mb-2">Location</p>
            <select name="location" id="location" className="cursor-pointer">
              <option value="tokyo">Tokyo</option>
              <option value="indonesia">Indonesia</option>
            </select>
          </div>

          <div>
            <p className="mb-2">Date</p>
            <input type="date" className="cursor-pointer" />
          </div>

          <div className="ml-8">
            <p className="ml-1 mb-2">Guest</p>
            <select name="guest" id="guest" className="cursor-pointer">
              <option value="1">1 Person</option>
              <option value="2">2 Person</option>
            </select>
          </div>

          <div className="relative left-20 bottom-6 bg-white min-w-36 h-18 rounded-t-2xl flex items-end">
            <button className="bg-blue-500 text-white py-3 px-5 rounded-md cursor-pointer flex items-center gap-2">
              <Search /> Search
            </button>
          </div>
        </div>
      </div>

      <div className="col-span-2 pl-20 grid grid-cols-3 gap-7 items-baseline">
        <div>
          <div className="h-60 mb-10">
            <img
              src={image1}
              alt="image1"
              className="w-full h-full in object-cover rounded-tl-[80px]"
            />
          </div>

          <div className="h-60">
            <img
              src={image2}
              alt="image2"
              className="w-full h-full in object-cover rounded-sm"
            />
          </div>
        </div>

        <div>
          <div className="h-60 mb-10">
            <img
              src={image3}
              alt="image3"
              className="w-full h-full in object-cover rounded-tr-[80px] rounded-b-2xl"
            />
          </div>
          <div className="h-40">
            <img
              src={image4}
              alt="image4"
              className="w-full h-full in object-cover rounded-2xl"
            />
          </div>
        </div>

        <div>
          <div className="h-80">
            <img
              src={image5}
              alt="image5"
              className="w-full h-full in object-cover rounded-tr-[80px] rounded-br-[80px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
