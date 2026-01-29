import React, { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import Video from "yet-another-react-lightbox/plugins/video";
import "yet-another-react-lightbox/styles.css";

import "./WorkVideo.css";

// 🔹 videos
import v1 from "../../assets/videos/work1.mp4";
import v2 from "../../assets/videos/work2.mp4";
import v3 from "../../assets/videos/work3.mp4";
import v4 from "../../assets/videos/work4.mp4";
import v5 from "../../assets/videos/work5.mp4";
import v6 from "../../assets/videos/work6.mp4";
import v7 from "../../assets/videos/work7.mp4";
import v8 from "../../assets/videos/work8.mp4";
import v9 from "../../assets/videos/work9.mp4";
import v10 from "../../assets/videos/work10.mp4";

// 🔹 images
import i1 from "../../assets/images/work1.jpg";
import i2 from "../../assets/images/work2.jpg";
import i3 from "../../assets/images/work3.jpg";
import i4 from "../../assets/images/work4.jpg";
import i5 from "../../assets/images/work5.jpg";
import i6 from "../../assets/images/work6.jpg";
import i7 from "../../assets/images/work7.jpg";
import i8 from "../../assets/images/work8.jpg";
import i9 from "../../assets/images/work9.jpg";
import i10 from "../../assets/images/work10.jpg";
import i11 from "../../assets/images/work11.jpg";
import i12 from "../../assets/images/work12.jpg";
import i13 from "../../assets/images/work13.jpg";
import i14 from "../../assets/images/work14.jpg";
import i15 from "../../assets/images/work15.jpg";
import i16 from "../../assets/images/work16.jpg";

const slides = [
  { type: "video", sources: [{ src: v1, type: "video/mp4" }] },
  { type: "video", sources: [{ src: v2, type: "video/mp4" }] },
  { type: "video", sources: [{ src: v3, type: "video/mp4" }] },
  { type: "video", sources: [{ src: v4, type: "video/mp4" }] },
  { type: "video", sources: [{ src: v5, type: "video/mp4" }] },
  { type: "video", sources: [{ src: v6, type: "video/mp4" }] },
  { type: "video", sources: [{ src: v7, type: "video/mp4" }] },
  { type: "video", sources: [{ src: v8, type: "video/mp4" }] },
  { type: "video", sources: [{ src: v9, type: "video/mp4" }] },
  { type: "video", sources: [{ src: v10, type: "video/mp4" }] },

  { src: i1 }, { src: i2 }, { src: i3 }, { src: i4 },
  { src: i5 }, { src: i6 }, { src: i7 }, { src: i8 },
  { src: i9 }, { src: i10 }, { src: i11 }, { src: i12 },
  { src: i13 }, { src: i14 }, { src: i15 }, { src: i16 },
];

const WorkVideo = () => {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  return (
    <section className="work-video">
      <h2>Live Work & Process</h2>

      <div className="work-grid">
        {slides.map((item, i) => (
          <div key={i} className="work-card" onClick={() => {
            setIndex(i);
            setOpen(true);
          }}>
            {item.type === "video" ? (
              <video src={item.sources[0].src} muted />
            ) : (
              <img src={item.src} alt="work" />
            )}
          </div>
        ))}
      </div>

      {open && (
        <Lightbox
          open={open}
          close={() => setOpen(false)}
          index={index}
          slides={slides}
          plugins={[Video]}
        />
      )}
    </section>
  );
};

export default WorkVideo;
