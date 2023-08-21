import React from "react";

interface Props {
    isValidator: boolean
    setValidator: (value: (((prevState: boolean) => boolean) | boolean)) => void
}

const ValidatorButton: React.FC<Props> = ({isValidator, setValidator}) => {
    return (
        <div>
            <input
                type="checkbox"
                checked={isValidator}
                onChange={() => {
                    setValidator(!isValidator)
                }}
            />
            Run as Validator?
        </div>
    );
}

export default ValidatorButton;
