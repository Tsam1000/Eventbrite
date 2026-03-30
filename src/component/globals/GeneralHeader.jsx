import { useEffect, useState } from "react";
import { BiTargetLock } from "react-icons/bi";
import { FaArrowLeft, FaChevronDown, FaChevronUp, FaSearch } from "react-icons/fa";
import { FaArrowTrendUp, FaLocationDot } from "react-icons/fa6";
import { GoVideo } from "react-icons/go";
import { IoTimeOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import { ClipLoader } from "react-spinners";

const GeneralHeader = () => {

  const [query, setQuery] = useState("");
  const [Location, setLocation] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [HelpCenter, setHelpCenter] = useState(false);
  const [Loading, setLoading] = useState(false);

  const searches = ["tech events", "lagos free events", "lagos", "events in march", "tech",]

  const handleSearchEvents = () => {
    setLoading(true);

    // simulate API call
    setTimeout(() => {
        setLoading(false);
    }, 2000);
  };


  return (
    <div className="border-y border-black/20 hover:cursor-pointer">
      <div className="flex items-center justify-between py-3 px-5">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-1">
          <img src="/assets/images.png" className="w-4 h-5" />
          <span className="text-[#F05537] text-xl font-bold pb-2">
            eventbrite
          </span>
        </Link>

        {/* Search */}
        <div className="flex items-center gap-3 border border-black/20 rounded-[50px] p-1 pl-4 bg-[#F8F7FA] hover:shadow-lg">
          <div className="relative flex justify-center items-center gap-3">
            {showDropdown? <FaArrowLeft /> : <FaSearch />}
            <input placeholder="Search events" onClick={handleSearchEvents} value={query} onChange={(e) => setQuery(e.target.value)} onFocus={() => setShowDropdown(true)} onBlur={() => setTimeout(() => setShowDropdown(false), 150)} className="text-[14px] outline-none" />

            {showDropdown && (
              <div className="absolute top-full left-0 mt-1.5 py-6 pl-4 pr-14 bg-white rounded-b-lg shadow-lg">
                {Loading ? <ClipLoader color={"cyan"} size={40} aria-label="Loading Spinner" data-testid="loader" /> :
                  <>
                    <h5 className="text-lg font-semibold pb-4">Trending Searches</h5>
                    {searches.map((element,i) => (
                      <div key={i} className="flex items-center gap-4 px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer text-[#585163]" onMouseDown={()=>{
                        setQuery(element); setShowDropdown(false);
                      }} >
                        <FaArrowTrendUp />
                        <p>{element}</p>
                      </div>
                    ))}
                  </>
                }
              </div>
            )}

            <div className="h-6 w-px bg-black/30"></div>

            <FaLocationDot  size={16}/>
            <input placeholder={Location ? "Search events" : "Lagos"} value={query} onChange={(e) => setQuery(e.target.value)} onFocus={() => setLocation(true)} onBlur={() => setTimeout(() => setLocation(false), 150)} className="text-[14px] outline-none" />

            {Location && (
              <div className="flex flex-col gap-6 absolute top-full left-56 w-max mt-2 py-6  bg-white rounded-b-lg shadow-lg text-[#585163] text-sm font-semibold">
                <div className="flex items-center gap-3 pl-6 pr-10">
                  <BiTargetLock size={20} className="text-[#3d64ff]" />
                  <p>Use my current location</p>
                </div>
                <div className="flex gap-3 pl-6 pr-10">
                  <GoVideo size={20} className="text-[#3d64ff]" />
                  <p>Browse online events</p>
                </div>
                <div className="border border-black/3"></div>
                <div className="flex gap-3 pl-6 pr-10">
                  <IoTimeOutline size={28} className="text-[#3d64ff]" />
                  <p>Lagos</p>
                </div>
              </div>
            )}

            <Link to="/search" className="flex items-center justify-center h-10 w-10 bg-[#CC3F24] text-white rounded-[50px]">
              <FaSearch />
            </Link>
          </div>
        </div>

        {/* Links */}
        <div className="flex gap-1 pr-5 text-[13px] font-semibold">
          <Link to="/events" className="hover:bg-gray-100 p-3 rounded-[40px]">Find Events</Link>
          <Link to="/create-event" className="hover:bg-gray-100 p-3 rounded-[40px]">Create Events</Link>

          <div className="flex items-center gap-1 relative hover:bg-gray-100 p-3 rounded-[40px]" onClick={() => setHelpCenter (show => !show)}>
            <div>Help Center</div>
            {HelpCenter ? <FaChevronUp /> :<FaChevronDown />}

            {HelpCenter &&(
              <div className="flex flex-col gap-6 absolute top-full mt-2 py-6 px-4 w-max  bg-white rounded-b-lg shadow-lg text-sm">
                <p>Help Center</p>
                <p>Find your ticket</p>
                <p>Contact your event organizer</p>
              </div>
            )}
          </div>

          <Link to="/find-my-ticket" className="hover:bg-gray-100 p-3 rounded-[40px]" >Find my tickets</Link>
          <Link to="/signin" className="hover:bg-gray-100 px-4 py-3 rounded-[40px]">Sign Up</Link>
        </div>

      </div>
    </div>
  );
};

export default GeneralHeader;