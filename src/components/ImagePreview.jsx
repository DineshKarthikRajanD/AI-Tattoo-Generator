import React from "react";

const ImagePreview = ({ image, err }) => {
  if (err) return <p className="text-rose-600">{err}</p>;

  if (!image) {
    return (
      <div className="h-64 border text-gray-500 bg-white rounded-2xl grid place-items-center mt-10">
        Waiting for your ideas...
      </div>
    );
  }
  return (
    <div className="bg-white border rounded-2xl p-4 shadow-sm mt-10">
      <img
        src={image}
        alt="Generated Tattoo"
        className="w-full rounded-xl object-cover"
      />
      <div className="flex justify-end">
        <a
          href={image}
          download="tattoo.png"
          className="text-sm px-3 py-2 rounded-lg border hover:bg-gray-50 mt-4"
        >
          Download PNG
        </a>
      </div>
    </div>
  );
};

export default ImagePreview;
