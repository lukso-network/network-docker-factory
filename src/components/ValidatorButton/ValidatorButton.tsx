import React, {useState} from "react";

const ValidatorButton: React.FC = () => {
    const [isValidator, setValidator] = useState(false)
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
