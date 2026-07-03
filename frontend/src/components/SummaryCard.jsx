import React from "react";

function SummaryCard({
  title,
  value,
  icon,
  color,
  subtitle,
}) {
  return (
    <div
      className="
     bg-white
rounded-3xl
shadow-lg
hover:shadow-2xl
transition-all
duration-300
hover:-translate-y-2
p-7
      shadow-md
      hover:shadow-2xl
      hover:-translate-y-2
      transition-all
      duration-300
      border
      border-gray-100
      "
    >
      <div className="flex items-start justify-between">

        <div>

          <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
            {title}
          </p>

          <h2 className="text-4xl font-extrabold text-slate-800 mt-3">
            {value}
          </h2>

          <p className="text-gray-400 text-sm mt-3">
            {subtitle}
          </p>

        </div>

        <div
          className={`
          w-16
          h-16
          rounded-2xl
          flex
          items-center
          justify-center
          text-white
          text-3xl
          shadow-lg
          ${color}
          `}
        >
          {icon}
        </div>

      </div>
    </div>
  );
}

export default SummaryCard;