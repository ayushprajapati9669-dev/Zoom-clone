import React, { useRef, useState } from "react"; // Fixed: Import useRef and useState hooks
import TextField from "@mui/material/TextField";
import { useEffect } from "react"; // Fixed: Import useEffect hook
import Button from "@mui/material/Button";
const SERVER_URL = "http://localhost:6000"; // Fixed: Define SERVER_URL constant
const connections = {}; // Fixed: Initialize connections object to store peer connections
const peerConfigConnection = {
  iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
};
function VideoMeet() {
  const socketRef = useRef(null); // Fixed: Create a ref to hold the socket connection
  const socketIdRef = useRef(null); // Fixed: Create a ref to hold the socket ID
  const localVideoRef = useRef(null);
  let [videoAvailable, setVideoAvailable] = useState(false); // Fixed: Create a state to track video availability
  let [audioAvailable, setAudioAvailable] = useState(false); // Fixed: Create a state to track audio availability
  let [isMuted, setIsMuted] = useState(false); // Fixed: Create a state to track if the user is muted
  let [video, setVideo] = useState(false); // Fixed: Create a state to track if the video is on
  let [audio, setAudio] = useState(false); // Fixed: Create a state to track if the audio is on
  let [screen, setScreen] = useState(false); // Fixed: Create a state to track if the screen is being shared
  let [showModal, setShowModal] = useState(false); // Fixed: Create a state to track if the modal is shown
  let [screenAvailable, setScreenAvailable] = useState(false); // Fixed: Create a state to track if the screen is available
  let [messages, setMessages] = useState([]); // Fixed: Create a state to track the messages
  let [message, setMessage] = useState(""); // Fixed: Create a state to track the current message
  let [newMessages, setNewMessages] = useState(0); // Fixed: Create a state to track the number of new messages
  let [askForUserName, setAskForUserName] = useState(true); // Fixed: Create a state to track if the user is asked for their name
  let [userName, setUserName] = useState(""); // Fixed: Create a state to track the user's name
  let [videos, setVideos] = useState([]); // Fixed: Create a state to track the videos

  // to do bad mein karenge
  /*if(isChrome() && !isFirefox()) {
    console.log("chrome");
  }*/
  const getPermissions = async () => {
    try {
      const videoPermissions = await navigator.mediaDevices.getUserMedia({
        video: true,
      });
      if (videoPermissions) {
        setVideoAvailable(true);
      } else {
        setVideoAvailable(false);
      }

      const audioPermissions = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });
      if (audioPermissions) {
        setAudioAvailable(true);
      } else {
        setAudioAvailable(false);
      }
      if (navigator.mediaDevices.getDisplayMedia) {
        setScreenAvailable(true);
      } else {
        setScreenAvailable(false);
      }
      const userMediaStream = new MediaStream([
        ...videoPermissions.getTracks(),
        ...audioPermissions.getTracks(),
      ]);
      window.localStream = userMediaStream;
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = userMediaStream;
      }
    } catch (error) {
      console.error("Error getting video permissions:", error);
    }
  };
  const getUserMedia = async () => {
    if (video && videoAvailable && audio && audioAvailable) {
      navigator.mediaDevices
        .getUserMedia({ video: true, audio: true })
        .then((stream) => {
          window.localStream = stream;
          if (localVideoRef.current) {
            localVideoRef.current.srcObject = stream;
          }
        })
        .catch((error) => {
          console.error("Error accessing media devices:", error);
        });
    }
  };

  useEffect(() => {
    if (video !== undefined && audio !== undefined) {
      getUserMedia();
    }
  }, []);
  useEffect(() => {
    getPermissions();
  }, []);

  const getMedia = () => {
    setVideo(true);
    setAudio(true);
    connectToSocketServer();
  };
  const connectToSocketServer = () => {
    socketRef.current = new WebSocket(SERVER_URL);
  };
  return (
    <>
      {askForUserName === true ? (
        <div>
          <h2>Enter into the lobby</h2>
          <TextField
            id="outlined-basic"
            label="Outlined"
            variant="outlined"
            onChange={(e) => setUserName(e.target.value)}
          />
          <Button variant="contained">Connect</Button>
          <div>
            <video ref={localVideoRef} autoPlay muted></video>
          </div>
        </div>
      ) : (
        <div></div>
      )}
      <h1></h1>
    </>
  );
}

export default VideoMeet;
