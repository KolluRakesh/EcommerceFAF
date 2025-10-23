import { faArchway, faBowlFood } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Hero = () => {
    return (
        <div className="h-[80vh]m-5 flex flex-row">
            <div className="flex-1 flex justify-center items-center">
                {/* <h1 className="text-[260px]">IMAGE</h1> */}
                <FontAwesomeIcon icon={faBowlFood} color='green' className="text-[600px]" />

            </div>
            <div className="flex-1">
                <h1 className="text-[180px]">You want it, </h1>
                <h1 className="text-[180px]">We got it, </h1>
            </div>
        </div>
    )
}

export default Hero;