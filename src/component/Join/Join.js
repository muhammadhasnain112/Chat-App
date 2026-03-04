import React, { useState } from 'react'
import "./Join.css";
import logo from "../../images/logo.png";
import { useNavigate } from "react-router-dom";

const Join = () => {
    const [name, setname] = useState("");
    const navigate = useNavigate();

    const handleJoin = () => {
        const trimmed = name.trim();
        if (trimmed) {
            navigate("/chat", { state: { userName: trimmed } });
        }
    };

    return (
        <div className="JoinPage">
            <div className="JoinContainer">
                <img src={logo} alt="logo" />
                <h1>C CHAT</h1>
                <input onChange={(e) => setname(e.target.value)} placeholder="Enter Your Name" type="text" id="joinInput" value={name} onKeyDown={(e) => e.key === "Enter" && handleJoin()} />
                <button type="button" className="joinbtn" onClick={handleJoin}>Login In</button>
            </div>
        </div>
    )
}

export default Join
