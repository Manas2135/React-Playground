export function List({ list }) {

    return (
        <>
            <ul>
                {list.map(i => (
                    <li key={i.id} style={{ color: i.bought ? 'green' : 'red', textDecoration: i.bought ? 'line-through' : 'none' }}  >
                        {i.item} - {i.price}
                    </li>
                ))}
            </ul>

        </>
    )
}