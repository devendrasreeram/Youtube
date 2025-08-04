import React from "react";
import Button from "./Button";

const categories = [
  "All", "Music", "Tamil Cinema", "Telugu Cinema", "Recruitment",
  "News", "Mixes", "Live", "AI", "Python", "Indian Cuisine",
   "New to You"
];

const ButtonList = () => {
  return (
    <div className="flex flex-wrap overflow-x-hidden">
      {categories.map((category, index) => (
        <div key={index} className="m-1 w-full sm:w-auto">
          <Button name={category} />
        </div>
      ))}
    </div>
  );
};

export default ButtonList;




