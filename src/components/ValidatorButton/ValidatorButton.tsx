import React from 'react';

interface Props {
  isValidator: boolean;
  setValidator: (newValue: boolean) => void;
}

const ValidatorButton: React.FC<Props> = ({ isValidator, setValidator }) => {
  return (
    <div>
      <input
        type="checkbox"
        checked={isValidator}
        onChange={(event) => {
          setValidator(event.target.checked);
        }}
      />
      {`    Run as Validator?`}
    </div>
  );
};

export default ValidatorButton;
