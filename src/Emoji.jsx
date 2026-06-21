import { useState } from "react";

function Emoji() {
    const [emoji, setEmoji] = useState(true);
    function IsSetEmoji() {
        setEmoji(!emoji);
    };
    return (
        <>
            <h1>{emoji ? "😁" : "😭"}</h1>
            <button onClick={IsSetEmoji}>Change Mood!!</button>
        </>
    )
}

export default Emoji;