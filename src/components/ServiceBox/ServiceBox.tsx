import React from "react";
import services from "@/docker/services";

interface Props {
    selectedExec: string
    selectedCons: string
    isValidator: boolean
}

const ServiceBox: React.FC<Props> = ({selectedExec, selectedCons, isValidator}) => {
    if (selectedExec === "none" && selectedCons === "none") {
        return (
            <div>
                Please select your clients!
            </div>
        )
    }

    return (
        <div>
            version: 3.8 <br />
            services: <br />
            {services.get(selectedExec)}{services.get(selectedCons)}
        </div>
    )
}

export default ServiceBox;
