import React from "react";

const getPage = (current, total) => {
  const pages = [];
  if (total <= 5) {
    for (let i = 1; i <= total; i++) pages.push(i);
  } else {
    if (current <= 3) {
      pages.push(1, 2, 3, "...", total);
    } else if (current >= total - 2) {
      pages.push(1, "...", total - 2, total - 1, total);
    } else {
      pages.push(1, "...", current - 1, current, current + 1, "...", total);
    }
  }
  return pages;
};

const Pagination = ({ page, dynamicPage, pageHandler }) => {
  return (
    <div className="mt-10 flex items-center space-x-2">
      {/* Prev Button */}
      <button
        onClick={() => pageHandler(page - 1)}
        disabled={page === 1}
        className={`px-3 py-1 rounded-md text-white transition ${
          page === 1
            ? "bg-red-400 cursor-not-allowed"
            : "bg-red-500 hover:bg-red-600"
        }`}
      >
        Prev
      </button>

      {/* Page Numbers */}
      {getPage(page, dynamicPage)?.map((item, index) => (
        <span
          key={index}
          onClick={() => typeof item === "number" && pageHandler(item)}
          className={`px-3 py-1 rounded-md cursor-pointer transition ${
            item === page
              ? "bg-red-500 text-white font-bold"
              : item === "..."
              ? "cursor-default"
              : "hover:bg-red-100 text-gray-700"
          }`}
        >
          {item}
        </span>
      ))}

      {/* Next Button */}
      <button
        onClick={() => pageHandler(page + 1)}
        disabled={page === dynamicPage}
        className={`px-3 py-1 rounded-md text-white transition ${
          page === dynamicPage
            ? "bg-red-400 cursor-not-allowed"
            : "bg-red-500 hover:bg-red-600"
        }`}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
