import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { destinations, popularcities } from "../../utils/data";
import { GoArrowUpRight } from "react-icons/go";
import { useRef } from "react";

const HomeSectionTwo = () => {

    const scrollRef = useRef (null);

    const ScrollLeft = () => {
        scrollRef.current.scrollBy({
            left: -1080,
            behavior: "smooth",
        })
    }
    const ScrollRight = () => {
        scrollRef.current.scrollBy({
            left: 1080,
            behavior: "smooth",
        })
    }

    return (
        <div className="bg-[#F8F7FA] py-[70px]">
            <div className="pl-16">
                <div className="flex justify-between">
                    <h3 className="text-2xl font-semibold">Top destinations in United States</h3>
                    <div className="flex gap-3">
                        <IoIosArrowBack onClick={ScrollLeft} size={50} className="rounded-full border-2 border-[#C1BDC7] p-2" />
                        <IoIosArrowForward onClick={ScrollRight} size={50} className="rounded-full border-2 border-[#C1BDC7] p-2" />
                    </div>
                </div>
                <div ref={scrollRef} className="overflow-x-scroll flex flex-nowrap gap-5 pt-16">
                    {destinations.map((element,i) => (
                        <div className="relative flex group" key={i}>
                            <img src={element.img} alt="" className="w-[340px] flex-none rounded-t-[40px] group-hover:scale-110 duration-500" />
                            <p className="absolute text-white text-4xl font-semibold pl-4 top-44">{element.name}</p>
                        </div>
                    ))}
                </div>
                <h3 className="text-2xl font-semibold py-10">Popular cities</h3>
                <div className="flex flex-wrap gap-4 text-sm font-semibold">
                    {popularcities.map((element,i) => (
                        <div className="flex items-center gap-2 bg-white p-3 rounded-[50px] hover:bg-black/10 duration-500" key={i}>
                            <p>{element}</p>
                            <GoArrowUpRight />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default HomeSectionTwo;