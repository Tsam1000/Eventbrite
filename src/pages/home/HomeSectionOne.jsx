import { FaChevronDown } from "react-icons/fa";
import { events } from "../../utils/data";

const HomeSectionOne = () => {
    return(
        <div className="pl-16 pb-24">
            <div className="flex gap-6 text-lg font-semibold border-y py-8">
                <p>Browsing events in</p>
                <div className="flex items-center gap-2 text-[#3659E3]">
                    <FaChevronDown />
                    <p>Lagos</p>
                </div>
            </div>
            <div className="flex gap-5 cursor-pointer py-3 font-semibold text-sm ">
                <p className="hover:text-black underline underline-offset-8 decoration-2 text-[#3659E3]">All</p>
                <p className="hover:underline underline-offset-8 decoration-2">For You</p>
                <p className="hover:underline underline-offset-8 decoration-2">Today</p>
                <p className="hover:underline underline-offset-8 decoration-2">This Weekend</p>
            </div>
            <h4 className="text-2xl font-bold py-3">Events in Lagos</h4>
            <div className="flex flex-wrap gap-10 ">
                {events.map((element,i)=>(
                    <div className="flex flex-col gap-2 w-[21%] font-semibold hover:shadow-xl rounded-b-[16px] hover:duration-300 p-2 hover:h-max" key={i}>
                        <img src={element.img} alt="" className="rounded-t-[16px]" />
                        <div className="flex flex-col gap-2 px-3">
                            {element.status && (<p className={element.status === "Just added" ? "bg-[#CDDFD6] text-[#1E0A3C] text-[14px] rounded-[10px] p-2 w-max": element.status === "Sales end soon" ? "bg-[#EEEAFB] text-[#1E0A3C] text-[14px] rounded-[10px] p-2 w-max": "bg-[#FEEDEA] text-[#1E0A3C] text-[14px] rounded-[10px] p-2 w-max"}>{element.status}</p>)}
                            <p className="text-[18px] text-[#3A3247] font-semibold">{element.title}</p>
                            <p className="text-sm text-[#3A3247] font-semibold">{element.time}</p>
                            <p className="text-[#585163]">{element.location}</p>
                            <p className="text-sm font-semibold">{element.price}</p>
                            <p className="text-xs text-[#716B7A]">{element.ad}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default HomeSectionOne ;