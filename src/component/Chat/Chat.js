import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from "react-router-dom";
import socketIo from "socket.io-client";
import "./Chat.css";
import sendLogo from "../../images/send.png";
import Message from "../Message/Message";
import ReactScrollToBottom from "react-scroll-to-bottom";
import closeIcon from "../../images/closeIcon.png";

let socket;

// Local: backend on port 2000. Production: use your deployed server URL
const ENDPOINT = process.env.REACT_APP_SOCKET_URL || "https://4dthmg3d-2000.asse.devtunnels.ms";

const Chat = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const user = location.state?.userName || "";
    const [id, setid] = useState("");
    const [messages, setMessages] = useState([]);

    useEffect(() => {
        if (!user) navigate("/", { replace: true });
    }, [user, navigate]);

    const send = () => {
        const message = document.getElementById('chatInput').value;
        socket.emit('message', { message, id });
        document.getElementById('chatInput').value = "";
    }

    useEffect(() => {
        if (!user) return;
        socket = socketIo(ENDPOINT, { transports: ['websocket'] });

        socket.on('connect', () => {
            setid(socket.id);
        });
        socket.emit('joined', { user });

        socket.on('welcome', (data) => {
            setMessages((prev) => [...prev, data]);
        })

        socket.on('userJoined', (data) => {
            setMessages((prev) => [...prev, data]);
        })

        socket.on('leave', (data) => {
            setMessages((prev) => [...prev, data]);
        })

        return () => {
            socket.disconnect();
            socket.off();
        }
    }, [user])

    useEffect(() => {
        if (!socket) return;
        socket.on('sendMessage', (data) => {
            setMessages((prev) => [...prev, data]);
        })
        return () => {
            socket.off('sendMessage');
        }
    }, [])

    return (
        <div className="chatPage">
            <div className="chatContainer">
                <div className="header">
                    <h2>C CHAT</h2>
                    <a href="/"> <img src={closeIcon} alt="Close" /></a>
                </div>
                <ReactScrollToBottom className="chatBox">
                    {messages.map((item, i) => <Message key={i} user={item.id === id ? '' : item.user} message={item.message} classs={item.id === id ? 'right' : 'left'} />)}
                </ReactScrollToBottom>
                <div className="inputBox">
                    <input onKeyPress={(event) => event.key === 'Enter' ? send() : null} type="text" id="chatInput" />
                    <button onClick={send} className="sendBtn"><img src={sendLogo} alt="Send" /></button>
                </div>
            </div>

        </div>
    )
}

export default Chat
