import React from "react";
import "./Programs.css";
import program_1 from "../../assets/program-1.png";
import program_2 from "../../assets/program-2.png";
import program_3 from "../../assets/program-3.png";
import ug from "../../assets/program-icon-1.png";
import pg from "../../assets/program-icon-2.png";
import phd from "../../assets/program-icon-3.png";

const Programs = () => {
  return (
    <div className="programs">
      <div className="program">
        <img src={program_1} alt="" />
        <div className="caption">
          <img src={ug} alt="" />
          <p>Under Graduation Programs</p>
          <h2></h2>
        </div>
      </div>
      <div className="program">
        <img src={program_2} alt="" />
        <div className="caption">
          <img src={pg} alt="" />
          <p>Post Graduation Programs</p>
          <h2></h2>
        </div>
      </div>
      <div className="program">
        <img src={program_3} alt="" />
        <div className="caption">
          <img src={phd} alt="" />
          <p>PhD Programs</p>
          <h2></h2>
        </div>
      </div>
    </div>
  );
};

export default Programs;
