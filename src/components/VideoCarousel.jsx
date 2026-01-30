import React, { useEffect, useRef, useState } from "react";
import { hightlightsSlides } from "../constants";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { pauseImg, playImg, replayImg } from "../utils";

// Register GSAP plugin
gsap.registerPlugin(useGSAP);

export const VideoCarousel = () => {
  const videoRef = useRef([]);
  const videoSpanRef = useRef([]);
  const videoDivRef = useRef([]);

  const [video, setVideo] = useState({
    isEnd: false,
    videoId: 0,
    isLastVideo: false,
    isPlaying: true, // Start with first video playing
  });

  const { isLastVideo, videoId, isPlaying } = video;
  const [loadedData, setLoadedData] = useState([]);

  // Auto-play when component mounts
  useGSAP(() => {
    // Simple fade in animation for videos
    gsap.to("#slider", {
      opacity: 1,
      duration: 1,
    });
  }, []);

  // Handle video playback logic
  useEffect(() => {
    const currentVideo = videoRef.current[videoId];
    
    if (currentVideo) {
      if (isPlaying) {
        console.log("Playing video:", videoId);
        currentVideo.currentTime = 0;
        currentVideo.play().catch(err => {
          console.error("Error playing video:", err);
        });
      } else {
        console.log("Pausing video:", videoId);
        currentVideo.pause();
      }
    }
  }, [videoId, isPlaying]);

  // Handle video metadata loaded
  const handleLoadedMetadata = (i, e) => {
    console.log(`Video ${i} loaded`);
    setLoadedData((pre) => [...pre, e]);
    
    // Auto-play first video when loaded
    if (i === 0 && !loadedData.length) {
      setVideo(prev => ({ ...prev, isPlaying: true }));
    }
  };

  // Update progress bars
  useEffect(() => {
    let anim;
    const videoElement = videoRef.current[videoId];
    const spanElement = videoSpanRef.current[videoId];

    if (videoElement && spanElement && isPlaying) {
      // Create animation for progress bar
      anim = gsap.to(spanElement, {
        width: "100%",
        duration: hightlightsSlides[videoId]?.videoDuration || 5, // Use actual video duration
        ease: "none",
        onComplete: () => {
          // Reset progress bar when video completes
          gsap.set(spanElement, { width: "0%" });
        }
      });

      return () => {
        if (anim) anim.kill();
      };
    }
  }, [videoId, isPlaying]);

  // Handle video end - auto-play next video
  const handleVideoEnd = (i) => {
    console.log(`Video ${i} ended`);
    
    if (i < hightlightsSlides.length - 1) {
      // Play next video
      setTimeout(() => {
        setVideo(prev => ({
          ...prev,
          videoId: i + 1,
          isPlaying: true,
        }));
      }, 500); // Small delay before next video starts
    } else {
      // Last video ended
      setVideo(prev => ({
        ...prev,
        isLastVideo: true,
        isPlaying: false,
      }));
    }
  };

  // Handle control button click
  const handleControlClick = () => {
    if (isLastVideo) {
      // Reset to first video
      setVideo({
        isEnd: false,
        videoId: 0,
        isLastVideo: false,
        isPlaying: true,
      });
      
      // Reset all progress bars
      videoSpanRef.current.forEach((span) => {
        if (span) gsap.set(span, { width: "0%" });
      });
    } else {
      // Toggle play/pause
      setVideo(prev => ({
        ...prev,
        isPlaying: !prev.isPlaying,
      }));
    }
  };

  return (
    <>
      <div className="flex items-center overflow-x-hidden" id="slider">
        {hightlightsSlides.map((list, i) => (
          <div 
            key={list.id} 
            className={`sm:pr-20 pr-10 shrink-0 ${i === videoId ? 'opacity-100' : 'opacity-0 absolute'}`}
            style={{ width: "100vw" }}
          >
            <div className="video-carousel_container">
              <div className="w-full h-full flex-center rounded-3xl overflow-hidden bg-black relative">
                <video
                  id={`video-${i}`}
                  playsInline
                  className={`${list.id === 2 ? "translate-x-44" : ""} pointer-events-none w-full h-full object-cover`}
                  preload="auto"
                  muted
                  autoPlay={i === 0} // Auto-play first video
                  ref={(el) => {
                    videoRef.current[i] = el;
                  }}
                  onEnded={() => handleVideoEnd(i)}
                  onLoadedMetadata={(e) => handleLoadedMetadata(i, e)}
                  onPlay={() => {
                    if (i === videoId) {
                      setVideo(prev => ({ ...prev, isPlaying: true }));
                    }
                  }}
                  onPause={() => {
                    if (i === videoId) {
                      setVideo(prev => ({ ...prev, isPlaying: false }));
                    }
                  }}
                >
                  <source src={list.video} type="video/mp4" />
                </video>

                <div className="absolute top-12 left-[5%] z-10">
                  {list.textLists.map((text, textIndex) => (
                    <p key={textIndex} className="md:text-2xl text-xl font-medium text-white">
                      {text}
                    </p>
                  ))}
                </div>

                {/* Video indicator */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="flex items-center space-x-3">
                    {hightlightsSlides.map((_, index) => (
                      <div
                        key={index}
                        className={`w-8 h-1 rounded-full ${index === videoId ? 'bg-white' : 'bg-gray-600'}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="relative flex-center mt-10">
        {/* Progress dots */}
        <div className="flex-center py-5 px-7 bg-gray-300 backdrop-blur rounded-full">
          {hightlightsSlides.map((_, i) => (
            <span
              key={i}
              ref={(el) => (videoDivRef.current[i] = el)}
              className="mx-2 w-3 h-3 bg-gray-200 rounded-full relative cursor-pointer"
              onClick={() => {
                // Jump to specific video
                setVideo(prev => ({
                  ...prev,
                  videoId: i,
                  isPlaying: true,
                  isLastVideo: false,
                }));
                
                // Reset all progress bars
                videoSpanRef.current.forEach((span, index) => {
                  if (span) {
                    if (index === i) {
                      gsap.set(span, { width: "0%" });
                    } else {
                      gsap.set(span, { width: "0%" });
                    }
                  }
                });
              }}
            >
              <span
                className="absolute h-full w-full rounded-full bg-white"
                ref={(el) => (videoSpanRef.current[i] = el)}
                style={{ width: i === videoId ? "0%" : "0%" }}
              />
            </span>
          ))}
        </div>

        {/* Control button */}
        <button className="control-btn ml-4" onClick={handleControlClick}>
          <img
            src={isLastVideo ? replayImg : !isPlaying ? playImg : pauseImg}
            alt={isLastVideo ? "replay" : !isPlaying ? "play" : "pause"}
            className="w-6 h-6"
          />
        </button>

        {/* Video counter */}
        <div className="ml-4 text-white text-lg font-medium">
          {videoId + 1} / {hightlightsSlides.length}
        </div>
      </div>
    </>
  );
};