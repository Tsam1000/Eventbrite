import { Outlet } from "react-router-dom";
import SearchHeader from "../component/globals/SearchHeader";
import GeneralFooter from "../component/globals/GeneralFooter";

const SearchLayout = () => {
    return(
        <div className="">
            <SearchHeader />
            <Outlet />
            <GeneralFooter />
        </div>
    )
}
export default SearchLayout;