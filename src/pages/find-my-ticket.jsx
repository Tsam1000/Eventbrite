import { Link } from "react-router-dom";
import AppLoader from "../hooks/AppLoader";
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";

const  FindMyTicket = () => {
    const [email, setemail] = useState ("")
    const [loading, setLoading] = useState(false);

    const handleContinue = () => {
        if (!email){
            toast.warn("please input your email");
            return;
        }
        setLoading(true);
        toast.info("Processing your request...", { autoClose: 1500 });

        // simulate API call
        setTimeout(() => {
            const success = email.includes("@")
            if (success) {
                toast.success("ticket found")
            } else{
                toast.error("The ticket with this mail is not found");
            }            
            setLoading(false);
        }, 2000);
    };

    return (
        <div className="h-screen flex">
            <ToastContainer />
            <div className="h-screen w-1/2 flex flex-col gap-3 px-32 py-10">
                <Link to="/" className="flex items-center gap-1">
                    <img src="/assets/images.png" className="w-4 h-3" />
                    <span className="text-[#F05537] text-xl font-bold pb-2">
                        eventbrite
                    </span>
                </Link>
                <div className="text-[52px] text-[#1E0A3C] w-[95%] py-3 font-bold leading-tight">
                    <p>What email did you use to buy tickets?</p>
                </div>
                <input type="email" placeholder="Email address" onChange={(e) => setemail(e.target.value)} value={email} className="border rounded-sm p-3 text-[#716B7A]" />
                <Link onClick={handleContinue} className="text-center text-white font-semibold rounded-sm p-3 bg-[#D1410C]"> {loading ? <AppLoader /> : "Continue"}</Link>
                <Link to="/" className="text-blue-600 text-lg font-semibold text-center">Back</Link>
            </div>
            <div className="w-1/2 overflow-hidden">
                <img src="/public/images/background-hero-image-compressed.jpg" alt="" className="w-full h-screen scale-x-[-1] scale-125 object-cover" />
            </div>
        </div>
    )
}

export default FindMyTicket;