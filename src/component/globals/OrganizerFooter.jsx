import { FaFacebook, FaInstagram, FaLinkedin, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const OrganizerFooter = () => {
    return(
        <div className="bg-[#ECEAE3]">
            <div className="p-10">
                <div className="flex gap-44 text-[15px] text-[#25272B] mb-4">
                    <div className="flex flex-col gap-2">
                        <h3 className="font-semibold text-xl my-1 text-black">Event Creation</h3>
                        <p>Sell Tickets Online</p>
                        <p>Event Registration Software</p>
                        <p>Event Payment System</p>
                        <p>Reserved Seating Ticketing</p>
                        <p>Timed Entry Ticketing</p>
                        <h3 className="font-semibold text-xl my-1 text-black">Event Promotion</h3>
                        <p>Eventbrite Ads</p>
                        <p>Email Marketing For Events</p>
                        <p>TikTok Promotion</p>
                        <h3 className="font-semibold text-xl my-1 text-black">Event Hosting</h3>
                        <p>Eventbrite Check-In App</p>
                        <p>Contactless Payments</p>
                        <h3 className="font-semibold text-xl my-1 text-black">All Features</h3>
                        <p>All Eventbrite Features</p>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h3 className="font-semibold text-xl my-1 text-black">By Industry</h3>
                        <p>Sell Music Tickets</p>
                        <p>Nightclub Management Software</p>
                        <p>Food & Drink Event Ticketing</p>
                        <p>Performing Arts Ticketing Software</p>
                        <p>Corporate Ticketing</p>
                        <h3 className="font-semibold text-xl my-1 text-black">By Use Case</h3>
                        <p>Sell Concert Tickets Online</p>
                        <p>Sell Music Festival Tickets</p>
                        <p>Nonprofit Event Registration</p>
                        <p>Party Ticketing Software</p>
                        <h3 className="font-semibold text-xl my-1 text-black">By Seasonal Moments</h3>
                        <p>Halloween Party Planning</p>
                        <p>St. Patrick's Day Party Planning</p>
                        <p>Christmas Party Planning</p>
                        <p>Valentine's Party Planning</p>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h3 className="font-semibold text-xl my-1 text-black">Learn</h3>
                        <p>Blog</p>
                        <p>Resources for Event Organizers</p>
                        <p>How to Use Eventbrite</p>
                        <p>App Marketplace</p>
                        <h3 className="font-semibold text-xl my-1 text-black">Connect</h3>
                        <p>Community</p>
                        <p>Webinars</p>
                        <p>Developers</p>
                        <h3 className="font-semibold text-xl my-1 text-black">Help & Support</h3>
                        <p>Help</p>
                        <p>Contact Support</p>
                    </div>
                </div>
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <p className="rounded-[40px] px-5 py-3 bg-black text-white font-semibold">Contact Sales</p>
                        <p className="rounded-[40px] px-5 py-3 bg-[#D5D4D0] font-semibold">Get Started</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="rounded-full p-3 bg-[#D5D4D0]"><FaTiktok size={20} /></div>
                        <div className="rounded-full p-3 bg-[#D5D4D0]"><FaLinkedin size={20} /></div>
                        <div className="rounded-full p-3 bg-[#D5D4D0]"><FaInstagram size={20} /></div>
                        <div className="rounded-full p-3 bg-[#D5D4D0]"><FaXTwitter size={20} /></div>
                        <div className="rounded-full p-3 bg-[#D5D4D0]"><FaFacebook size={20} /></div>
                    </div>
                </div>
                <div className="border border-[#D5D4D0] my-7"></div>
            </div>
        </div>
    )
}

export default OrganizerFooter;