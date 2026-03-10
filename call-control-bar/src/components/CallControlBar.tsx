import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  ChevronUp,
  Monitor,
  LayoutGrid,
  Type,
  MoreVertical,
  PhoneOff,
} from "lucide-react";
import "./CallControlBar.css";

export function CallControlBar() {
  const [cameraOn, setCameraOn] = useState(true);
  const [micOn, setMicOn] = useState(true);
  const [optionsOpen, setOptionsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOptionsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="call-control-bar" role="toolbar" aria-label="Call controls">
      {/* Camera (with options caret per design) */}
      <motion.button
        type="button"
        className="call-control-bar__btn call-control-bar__btn--with-caret"
        aria-pressed={cameraOn}
        aria-label={cameraOn ? "Turn camera off" : "Turn camera on"}
        title={cameraOn ? "Turn camera off" : "Turn camera on"}
        onClick={() => setCameraOn((v) => !v)}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
      >
        <span className="call-control-bar__btn-inner">
          <AnimatePresence mode="wait">
            {cameraOn ? (
              <motion.span
                key="on"
                className="call-control-bar__icon"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              >
                <Video aria-hidden />
              </motion.span>
            ) : (
              <motion.span
                key="off"
                className="call-control-bar__icon"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              >
                <VideoOff aria-hidden />
              </motion.span>
            )}
          </AnimatePresence>
          <ChevronUp className="call-control-bar__caret" aria-hidden />
        </span>
      </motion.button>

      {/* Mic (with options caret per design) */}
      <motion.button
        type="button"
        className="call-control-bar__btn call-control-bar__btn--with-caret"
        aria-pressed={micOn}
        aria-label={micOn ? "Mute microphone" : "Unmute microphone"}
        title={micOn ? "Mute microphone" : "Unmute microphone"}
        onClick={() => setMicOn((v) => !v)}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
      >
        <span className="call-control-bar__btn-inner">
          <AnimatePresence mode="wait">
            {micOn ? (
              <motion.span
                key="on"
                className="call-control-bar__icon"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              >
                <Mic aria-hidden />
              </motion.span>
            ) : (
              <motion.span
                key="off"
                className="call-control-bar__icon"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              >
                <MicOff aria-hidden />
              </motion.span>
            )}
          </AnimatePresence>
          <ChevronUp className="call-control-bar__caret" aria-hidden />
        </span>
      </motion.button>

      {/* Share content / screen (per design: before Grid) */}
      <motion.button
        type="button"
        className="call-control-bar__btn"
        aria-label="Share content"
        title="Share content"
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
      >
        <Monitor aria-hidden />
      </motion.button>

      {/* Grid (layout / participants) */}
      <motion.button
        type="button"
        className="call-control-bar__btn"
        aria-label="Layout and share options"
        title="Layout and share options"
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
      >
        <LayoutGrid aria-hidden />
      </motion.button>

      {/* Captions / A */}
      <motion.button
        type="button"
        className="call-control-bar__btn"
        aria-label="Captions and transcription"
        title="Captions and transcription"
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
      >
        <Type aria-hidden />
      </motion.button>
      <div className="call-control-bar__options-wrap" ref={menuRef}>
        <motion.button
          type="button"
          className="call-control-bar__btn"
          aria-expanded={optionsOpen}
          aria-haspopup="menu"
          aria-label="More options"
          title="More options"
          onClick={() => setOptionsOpen((v) => !v)}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 400, damping: 28 }}
        >
          <MoreVertical aria-hidden />
        </motion.button>

        <AnimatePresence>
          {optionsOpen && (
            <motion.ul
              className="call-control-bar__menu"
              role="menu"
              aria-label="Call options"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <li role="none">
                <button type="button" className="call-control-bar__menu-item" role="menuitem">
                  Settings
                </button>
              </li>
              <li role="none">
                <button type="button" className="call-control-bar__menu-item" role="menuitem">
                  Participants
                </button>
              </li>
              <li role="none">
                <button type="button" className="call-control-bar__menu-item" role="menuitem">
                  Report issue
                </button>
              </li>
            </motion.ul>
          )}
        </AnimatePresence>
      </div>

      {/* Hang up */}
      <motion.button
        type="button"
        className="call-control-bar__hangup"
        aria-label="End call"
        title="End call"
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
      >
        <PhoneOff aria-hidden />
      </motion.button>
    </div>
  );
}
