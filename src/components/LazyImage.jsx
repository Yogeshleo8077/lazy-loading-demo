import React, { useEffect, useRef, useState } from "react";

function LazyImage({ src, alt, width = "200px", height = "200px" }) {
  const imgRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const imgElement = imgRef.current;
    if (!imgElement) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // When image comes into view
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(imgElement);
          }
        });
      },
      {
        threshold: 0.2,
      }
    );

    observer.observe(imgElement);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={imgRef}
      style={{
        width,
        height,
        background: "#eee",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "1rem",
        overflow: "hidden",
      }}
    >
      {isVisible ? (
        <img
          src={src}
          alt={alt}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      ) : (
        <span>Loading image...</span>
      )}
    </div>
  );
}

export default LazyImage;
