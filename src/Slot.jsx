export function Slot({ one, two, three }) {
    const result = one === two && two === three ? "Jackpot!!!!" : "Try Again!";
    return (
        <div style={{ backgroundColor: result === "Jackpot!!!!" ? "green" : "red" }}>
            <h1>Slot</h1>
            <h2>{result}</h2>
            <p> <span>👉 </span>{one}
                <span> 👉 </span>{two}
                <span> 👉 </span> {three}</p>
        </div>
    )
}