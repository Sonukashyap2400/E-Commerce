import React from "react";

const Title = ({ text1, text2 }) => {
  return (
    <div className="w-full flex flex-col items-center text-center gap-3 my-10">
      <p className="text-l sm:text-sm font-semibold tracking-[0.35em] uppercase text-neutral-500">
        {text1}
      </p>

      <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-neutral-900">
        <span className="font-serif">{text2}</span>
      </h2>

      <div className="mt-1 h-/[2px] w-10 sm:w-14 bg-neutral-900 rounded-full" />
    </div>
  );
};

export default Title;