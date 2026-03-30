import { useRef, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import useClickOutside from "../../hooks/ClickOutside";

const GeneralFooter = () => {

    const [Country, setCountry] = useState(false);
    const CountryRef = useRef();
    useClickOutside(CountryRef, () => setCountry(false));

    return (
        <div className="bg-[#1E0A3C] text-[#DBDAE3] text-xs pl-6 pr-18">
            <div className="flex gap-32 py-3">
                <div className="flex flex-col gap-2">
                    <h3 className="text-[14px] font-bold py-4">Use Eventbrite</h3>
                    <a href="" className="footer">Create Events</a>
                    <a href="" className="footer">Pricing</a>
                    <a href="" className="footer">Event Marketing Platform</a>
                    <a href="" className="footer">Eventbrite Mobile Ticket App</a>
                    <a href="" className="footer">Eventbrite Check-In App</a>
                    <a href="" className="footer">Eventbrite App Marketplace</a>
                    <a href="" className="footer">Event Registration Software</a>
                    <a href="" className="footer">Community Guidelines</a>
                    <a href="" className="footer">FAQs</a>
                    <a href="" className="footer">Sitemap</a>                    
                </div>
                <div className="flex flex-col gap-2">
                    <h3 className="text-[14px] font-bold py-4">Plan Events</h3>
                    <a href="" className="footer">Sell Tickets Online</a>
                    <a href="" className="footer">Performing Arts Ticketing Software</a>
                    <a href="" className="footer">Sell Concert Tickets Online</a>
                    <a href="" className="footer">Event Payment System</a>
                    <a href="" className="footer">Solutions for Professional Services</a>
                    <a href="" className="footer">Event Management Software</a>
                    <a href="" className="footer">Halloween Party Planning</a>
                    <a href="" className="footer">Virtual Events Platform</a>
                    <a href="" className="footer">QR Codes for Event Check-In</a>
                    <a href="" className="footer">Post your event online</a>
                </div>
                <div className="flex flex-col gap-2">
                    <h3 className="text-[14px] font-bold py-4">Find Events</h3>
                    <a href="" className="footer">New Orleans Food & Drink Events</a>
                    <a href="" className="footer">San Francisco Holiday Events</a>
                    <a href="" className="footer">Tulum Music Events</a>
                    <a href="" className="footer">Denver Hobby Events</a>
                    <a href="" className="footer">Atlanta Pop Music Events</a>
                    <a href="" className="footer">New York Events</a>
                    <a href="" className="footer">Chicago Events</a>
                    <a href="" className="footer">Events in Dallas Today</a>
                    <a href="" className="footer">Los Angeles Events</a>
                    <a href="" className="footer">Washington Events</a>
                </div>
                <div className="flex flex-col gap-2">
                    <h3 className="text-[14px] font-bold py-4">Connect With Us</h3>
                    <a href="" className="footer">Contact Support</a>
                    <a href="" className="footer">Contact Sales</a>
                    <a href="" className="footer">X</a>
                    <a href="" className="footer">Facebook</a>
                    <a href="" className="footer">LinkedIn</a>
                    <a href="" className="footer">Instagram</a>
                    <a href="" className="footer">TikTok</a>
                </div>
            </div>
            <div className="flex justify-between py-7 cursor-pointer">
                <p>© 2026 Eventbrite</p>
                <div className="w-[70%]">
                    <ul className="flex flex-wrap gap-2 list-[square]">
                        <li>How It Works</li>
                        <li>Pricing</li>
                        <li>Contact </li>
                        <li>Support</li>
                        <li>About</li>
                        <li>Blog</li> 
                        <li>Help</li>
                        <li>Careers</li>
                        <li>Press</li>
                        <li>Impact</li>
                        <li>Investors</li>
                        <li>Security</li>
                        <li>Developers</li>
                        <li>Status</li>
                        <li>Terms</li>
                        <li>Privacy</li>
                        <li>Accessibility</li>
                        <li>Cookies</li>
                        <li>Manage Cookie</li>
                        <li>Preferences</li>
                        <li>Do Not Sell or Share My Personal Information</li>
                    </ul>
                </div>
                <div className="relative flex gap-2 items-center" ref={CountryRef} onClick={() => setCountry (show => !show)}>
                    <p>United States</p>
                    <IoIosArrowDown color="#4B4D63" size={20} />
                    {Country &&(
                        <div className="absolute flex flex-col gap-2 p-3 w-max bottom-full border bg-white text-black text-sm">
                            <p>Schweiz</p>
                            <p>Singapore</p>
                            <p>Suisse</p>
                            <p>Sverige</p>
                            <p>United Kingdom</p>
                            <p>United State</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default GeneralFooter;