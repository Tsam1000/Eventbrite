import { Outlet } from "react-router-dom";
import GeneralHeader from "../component/globals/GeneralHeader";
import GeneralFooter from "../component/globals/GeneralFooter";

const GeneralLayout = () =>{
    return(
        <div className="">
            <GeneralHeader />
            <Outlet />
            <GeneralFooter />
        </div>
    )
}

export default GeneralLayout;