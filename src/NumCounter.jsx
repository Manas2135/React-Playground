import { useState } from "react";

function NumCounter() {
    const [num, setNum] = useState(0);

    return (<>
        <h1>{num}</h1>
        <button onClick={() => setNum(num + 1)}>Number Counter</button >
    </>
    )

}

export default NumCounter;