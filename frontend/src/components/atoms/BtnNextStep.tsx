import React from "react";
import "./BtnNextStep.css";

interface BtnNextStepProps {
  onClick?: () => void;
}

const BtnNextStep: React.FC<BtnNextStepProps> = ({ onClick }) => {
  return (
    <div className="btn-next-step" onClick={onClick}>
      <div className="arrow-body" />
      <div className="arrow-head" />
    </div>
  );
};

export default BtnNextStep;
