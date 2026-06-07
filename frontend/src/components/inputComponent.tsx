"use client";

import { useRef, useState } from "react";
import { BsEyeFill, BsEyeSlashFill } from "react-icons/bs";

type Props = {
  name: string;
  placeholder: string;
  type: "text" | "email" | "password";
  value: string;
  onChange: (value: string) => void;
};

export default function InputComponent({
  name,
  placeholder,
  type,
  value,
  onChange,
}: Props) {
  const [check, setCheck] = useState(false);
  const [change, setChange] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  const handleMouseEnter = () => {
    setCheck(true);
    inputRef.current?.focus();
  };

  const handleMouseLeave = () => {
    setCheck(false);
  };

  return (
    <label>
      <div
        className="px-4 relative h-16 flex flex-col justify-end"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <p
          className={`
            top-0
            left-6
            absolute
            transition-all
            duration-300
            ease-in-out
            capitalize
            font-bold
            text-gray-300
            ${
              check
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }
          `}
        >
          {name}
        </p>

        <div className="border border-red-50 rounded-md p-2 flex">
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            type={change ? "text" : type}
            placeholder={placeholder}
            className={`outline-none w-full ${
              check ? "cursor-text" : "cursor-pointer"
            }`}
          />

          <div className="px-2 cursor-pointer">
            {type === "password" &&
              (change ? (
                <BsEyeSlashFill
                  size={25}
                  onClick={() => setChange((prev) => !prev)}
                />
              ) : (
                <BsEyeFill
                  size={25}
                  onClick={() => setChange((prev) => !prev)}
                />
              ))}
          </div>
        </div>
      </div>
    </label>
  );
}