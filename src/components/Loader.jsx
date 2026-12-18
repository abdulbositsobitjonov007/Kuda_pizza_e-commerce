import React from 'react';

export function PageLoader({ text = 'Готовим вкусное меню...' }) {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-5 px-4 py-16">
      <div className="relative flex items-center justify-center w-24 h-24">
        <div className="absolute inset-0 rounded-full border-4 border-[#FF7010]/20" />
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#FF7010] border-r-[#FF7010] animate-spin" />
        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#FF7010]/10 animate-pulse">
          <svg
            viewBox="0 0 64 64"
            className="w-9 h-9 text-[#FF7010]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M32 6C19.5 6 8.8 11.4 4 19.2L32 58L60 19.2C55.2 11.4 44.5 6 32 6Z"
              fill="currentColor"
              fillOpacity="0.18"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M8.5 16.5C15 11.5 23.1 8.8 32 8.8C40.9 8.8 49 11.5 55.5 16.5"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="27" cy="24" r="3.2" fill="currentColor" />
            <circle cx="38" cy="28" r="3" fill="currentColor" />
            <circle cx="31" cy="39" r="3.2" fill="currentColor" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col items-center gap-1.5 text-center">
        <p className="text-lg font-semibold text-gray-800">{text}</p>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#FF7010] animate-bounce [animation-delay:-0.3s]" />
          <span className="w-2 h-2 rounded-full bg-[#FF7010] animate-bounce [animation-delay:-0.15s]" />
          <span className="w-2 h-2 rounded-full bg-[#FF7010] animate-bounce" />
        </div>
      </div>
    </div>
  );
}

export function HomeSkeleton() {
  return (
    <section className="py-7.5 px-5 animate-pulse">
      <div className="container mx-auto">
        <div className="flex items-center justify-between overflow-hidden gap-5">
          {Array.from({ length: 7 }).map((_, idx) => (
            <div
              key={idx}
              className="flex flex-col shrink-0 items-center justify-center bg-white w-33.75 h-26 border border-gray-200 rounded-lg gap-2.5"
            >
              <div className="w-8 h-8 rounded-full bg-gray-200" />
              <div className="w-20 h-4 rounded bg-gray-200" />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-7.5">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="bg-white flex gap-5 rounded-lg w-full h-50 border border-gray-200 p-5"
            >
              <div className="w-27 h-27 lg:w-35 lg:h-35 shrink-0 rounded-md bg-gray-200" />
              <div className="flex flex-col justify-between w-full py-2">
                <div className="space-y-2">
                  <div className="h-5 bg-gray-200 rounded w-3/4" />
                  <div className="h-4 bg-gray-100 rounded w-1/2" />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div className="h-6 bg-gray-200 rounded w-16" />
                  <div className="h-12 bg-[#FF7010]/20 rounded w-27.5" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-5 mt-10 flex flex-col md:flex-row gap-5 items-center">
          <div className="h-6 w-52 bg-gray-200 rounded" />
          <div className="h-12 w-full bg-gray-100 rounded-md" />
          <div className="h-12 w-full md:max-w-37.5 bg-[#FF7010]/20 rounded-md" />
        </div>

        <div className="my-10 space-y-10">
          <div>
            <div className="h-10 w-44 bg-gray-200 rounded mb-5" />
            <div className="grid gap-2.5 sm:gap-5 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-lg border border-gray-200 p-2 sm:p-5 space-y-3"
                >
                  <div className="w-full h-40 sm:h-60 lg:h-65 bg-gray-200 rounded-md" />
                  <div className="h-6 bg-gray-200 rounded w-3/4" />
                  <div className="flex items-center justify-between gap-2 pt-2">
                    <div className="h-12 bg-[#FF7010]/20 rounded w-27.5" />
                    <div className="h-6 bg-gray-200 rounded w-16" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SliderSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-10 animate-pulse">
      {Array.from({ length: 4 }).map((_, idx) => (
        <div
          key={idx}
          className="bg-white rounded-lg border border-gray-200 p-5 space-y-4"
        >
          <div className="w-full h-47.5 bg-gray-200 rounded-md" />
          <div className="h-6 bg-gray-200 rounded w-3/4" />
          <div className="h-12 bg-[#FF7010]/20 rounded w-full" />
        </div>
      ))}
    </div>
  );
}

