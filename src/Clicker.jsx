function Clicker({ alertMsg, name }) {

    return (
        <button onClick={() => alert(alertMsg)}>{name}</button>
    )
}

export default Clicker;