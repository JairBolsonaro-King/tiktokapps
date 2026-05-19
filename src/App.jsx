import React, { useState, useRef } from "react";

const videosData = [
  {
    id: 1,
    username: "@natureza",
    description: "Vídeo relaxante da natureza 🌿",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 2,
    username: "@sapeflores",
    description: "Flor Linda",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
];

function VideoCard({ data }) {
  const [likes, setLikes] = useState(120);
  const [comments, setComments] = useState([]);
  const [liked, setLiked] = useState(false);
  const [muted, setMuted] = useState(true);

  const [showCommentInput, setShowCommentInput] = useState(false);
  const [inputComment, setInputComment] = useState("");

  const videoRef = useRef(null);

  const handleLike = () => {
    if (liked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }

    setLiked(!liked);
  };

  const toggleMute = () => {
    const video = videoRef.current;

    if (video) {
      video.muted = !video.muted;
      setMuted(video.muted);
    }
  };

  const sendComment = () => {
    if (inputComment.trim() === "") return;

    setComments([...comments, inputComment]);

    setInputComment("");
    setShowCommentInput(false);
  };

  return (
    <div style={styles.videoContainer}>
      <div style={styles.phoneFrame}>
        <video
          ref={videoRef}
          src={data.video}
          style={styles.video}
          autoPlay
          loop
          muted
          playsInline
        />

        <div style={styles.overlay}>
          <div style={styles.info}>
            <h3 style={styles.username}>{data.username}</h3>
            <p style={styles.description}>{data.description}</p>
          </div>

          <div style={styles.actions}>
            <button style={styles.button} onClick={handleLike}>
              <span style={styles.icon}>❤️</span>
              <span>{likes}</span>
            </button>

            <button
              style={styles.button}
              onClick={() => setShowCommentInput(true)}
            >
              <span style={styles.icon}>💬</span>
              <span>{comments.length}</span>
            </button>

            <button style={styles.button} onClick={toggleMute}>
              <span style={styles.icon}>{muted ? "🔇" : "🔊"}</span>
            </button>
          </div>
        </div>

        {showCommentInput && (
          <div style={styles.commentPopup}>
            <input
              type="text"
              placeholder="Digite um comentário..."
              value={inputComment}
              onChange={(e) => setInputComment(e.target.value)}
              style={styles.input}
            />

            <button style={styles.sendButton} onClick={sendComment}>
              Enviar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div style={styles.app}>
      {videosData.map((video) => (
        <VideoCard key={video.id} data={video} />
      ))}
    </div>
  );
}

const styles = {
  app: {
    backgroundColor: "#000",
    height: "100vh",
    overflowY: "scroll",
    scrollSnapType: "y mandatory",
  },

  videoContainer: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    scrollSnapAlign: "start",
  },

  phoneFrame: {
    position: "relative",
    width: "360px",
    height: "720px",
    borderRadius: "25px",
    overflow: "hidden",
    backgroundColor: "#000",
    boxShadow: "0 0 30px rgba(0,0,0,0.8)",
  },

  video: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  overlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    padding: "20px",
    boxSizing: "border-box",
    background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)",
    color: "white",
  },

  info: {
    maxWidth: "70%",
  },

  username: {
    margin: 0,
    fontSize: "22px",
    fontWeight: "bold",
  },

  description: {
    marginTop: "8px",
    fontSize: "15px",
  },

  actions: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    alignItems: "center",
  },

  button: {
    background: "rgba(255,255,255,0.15)",
    border: "none",
    color: "white",
    borderRadius: "50%",
    width: "60px",
    height: "60px",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    backdropFilter: "blur(5px)",
    fontSize: "14px",
  },

  icon: {
    fontSize: "24px",
  },

  commentPopup: {
    position: "absolute",
    bottom: "20px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "90%",
    background: "rgba(0,0,0,0.9)",
    padding: "15px",
    borderRadius: "15px",
    display: "flex",
    gap: "10px",
    zIndex: 10,
  },

  input: {
    flex: 1,
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
    fontSize: "16px",
  },

  sendButton: {
    background: "#ff0050",
    color: "white",
    border: "none",
    padding: "12px 18px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
