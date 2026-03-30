import { ClipLoader } from "react-spinners";

const AppLoader = () => {
    return(
        <ClipLoader
        color={"white"}
        size={15}
        aria-label="Loading Spinner"
        data-testid="loader"
        />
    )
}

export default AppLoader;