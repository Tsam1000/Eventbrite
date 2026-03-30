import { useEffect, useState } from "react";
import { FaApple, FaFacebook } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router-dom";
import AppLoader from "../hooks/AppLoader";
import { ClipLoader } from "react-spinners";

const Signin = () => {

    const [load, setload] = useState(true);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // simulate loading
        setTimeout(() => {
            setload(false);
        }, 2000);
    }, []);
    const handleContinue = () => {
        setLoading(!loading);

        // simulate API call
        setTimeout(() => {
            setLoading(loading);
        }, 2000);
    };

    if (load) return <ClipLoader color={"black"} size={40} aria-label="Loading Spinner" data-testid="loader" />;

    return (
        <div className="relative flex justify-center items-center">
            <img src="/images/background-hero-image-compressed.jpg" alt=""  className="h-[120vh] w-full object-cover"/>
            <div className="absolute flex flex-col gap-7 p-10 bg-white w-[38%] h-[110vh]">
                <Link to="/" className="flex items-center gap-1">
                    <img src="/assets/images.png" className="w-4 h-3" />
                    <span className="text-[#F05537] text-xl font-bold pb-2">
                        eventbrite
                    </span>
                </Link>
                <div className="text-[40px] text-[#39364F] font-bold leading-tight">
                    <p>Welcome!</p>
                    <p>What's your email?</p>
                </div>
                <input type="email" placeholder="Email" className="border rounded-sm p-3 text-[#716B7A]" />
                <Link onClick={handleContinue} className="text-center text-white font-semibold rounded-sm p-3 bg-[#D1410C]"> {loading ? <AppLoader /> : "Continue"}</Link>
                <div className="flex items-center gap-3 text-[#716B7A] font-semibold">
                    <div className="flex-1 h-px bg-gray-300"></div>
                    <span>Or sign in with</span>
                    <div className="flex-1 h-px bg-gray-300"></div>
                </div>  
                <div className="text-sm text-[#716B7A]">By clicking Continue or the Apple, Google, or Facebook icons, you agree to Eventbrite's <span className="text-[#3659E3] underline font-semibold">Terms of Service</span> and <span className="text-[#3659E3] underline font-semibold">Privacy Policy.</span></div>     
                <div className="flex justify-around items-center">
                    <div className="border border-gray-300 rounded-sm p-3">
                        <FaApple size={25} />
                    </div>
                    <div className="border border-gray-300 rounded-sm p-3">
                        <FcGoogle size={25} />
                    </div>
                    <div className="border border-gray-300 rounded-sm p-3">
                        <FaFacebook size={25} className="text-[#2177FF]" />
                    </div>
                </div>
                <div className="text-[#3659E3] text-sm text-center font-semibold">Need help finding your tickets?</div>  
            </div>
        </div>
    )
}

export default Signin;