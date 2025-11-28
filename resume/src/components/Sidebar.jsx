import React from "react";
import { Link } from "react-router-dom";
import image from "../assets/sonuimg.jpg"

function Sidebar() {
  return (
    <>
      <div className=" w-25 bg-info-subtle " id="sidebar">
        <div className="text-center p-3">
          <img
            src={image}
            alt=""
            className="rounded-circle border border-3 border-dark object-fit-cover p-1"
            width={"150px"}
            height={"150px"}
          />
          <div className="fs-5 fw-bold">Sonu Lovewanshi</div>
        </div>
        <ul className="list-unstyled d-grid gap-2 ms-5">
          <li>
            <Link to={"/"} className="fs-4 text-decoration-none text-dark ">Home</Link>
          </li>
          <li>
            <Link to={"/about"} className="fs-4 text-decoration-none">About</Link>
          </li>
          <li>
            <Link to={"/education"} className="fs-4 text-decoration-none">Education</Link>
          </li>
          <li>
            <Link to={"/project"} className="fs-4 text-decoration-none">Project</Link>
          </li>
          <li>
            <Link to={"/certificate"} className="fs-4 text-decoration-none">Certificate</Link>
          </li>
          <li>
            <Link to={"/contact"} className="fs-4 text-decoration-none">Contact</Link>
          </li>
        </ul>
      </div>
    </>
  );
}

export default Sidebar; 