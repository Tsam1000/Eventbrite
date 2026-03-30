import { Outlet } from "react-router-dom";
import OrganizerHeader from "../component/globals/OrganizerHeader";
import OrganizerFooter from "../component/globals/OrganizerFooter";

const OrganizerLayout = () => {
    return(
        <div className="">
            <OrganizerHeader />
            <Outlet />
            <OrganizerFooter />
        </div>
    )
}

export default OrganizerLayout;