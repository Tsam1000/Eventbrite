import { Link } from "react-router-dom";

const OrganizerHeader = () => {
    return (
        <div className="">
            <div className="flex justify-between items-center py-3 px-7 text-[17px] text-[#161719] font-semibold">
                <div className="flex gap-5 items-center">
                    <Link to="/" className="flex items-center gap-1">
                        <img src="/assets/images.png" className="w-4 h-5" />
                        <span className="text-[#F05537] text-xl font-bold pb-2">
                            Organizer
                        </span>
                    </Link>
                    <p>Features</p>
                    <p>Event Types</p>
                    <p>Resources</p>
                    <p>Pricing</p>
                </div>
                <div className="flex items-center gap-3">
                    <p className="rounded-[40px] px-5 py-2 bg-[#D5D4D0] font-semibold">Get Started</p>
                    <p className="rounded-[40px] px-5 py-2 bg-black text-white font-semibold">Contact Sales</p>
                </div>
            </div>
        </div>
    )
}

export default OrganizerHeader;