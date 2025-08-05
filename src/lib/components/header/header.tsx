import React from "react";
import { Images } from "@/lib/constant/images";
import { Button } from "@/components/ui/button";
import { AppColors } from "@/lib/constant/colors";

export const Header = () => {
  return (
    <div
      className="flex justify-between h-20  px-5 items-center "
      style={{
        backgroundColor: AppColors.primaColor,
      }}
    >
      {/* logo */}
      <div className="h-15 w-15 ">
        <img src={Images.logo} className=" items-center object-cover" />
      </div>

      {/* menu */}
      <div className="flex text-white text-sm">
        <ul className="flex gap-5 ">
          <li>
            <a href="#">Home</a>
          </li>
          <li>
            <a href="#">Services</a>
          </li>
          <li>
            <a href="#">Portfolio / Work</a>
          </li>
          <li>
            <a href="#">About Us</a>
          </li>
          <li>
            <a href="#">Blog</a>
          </li>
          <li>
            <a href="#">Contact</a>
          </li>
        </ul>
      </div>
      {/* get's started button */}
      <div className="ml-5">
        <Button variant="outline">Let's Talks</Button>
      </div>
    </div>
  );
};
