import Boxlist from "./Boxlist";
function Boxlist() {
    const colors = [
        '#c1121f',
        '#fdf0d5',
        '#003049',
        '#606c38',
        '#dda15e',
        '#cdb4db',
        '#ffafcc',
        '#540b0e',
        '#264653',
        '#6a994e',
        '#0a9396',
        '#d4d7d9',
        '#e9c46a',
        '#f4a261',
        '#e76f51',
        '#2a9d8f',
        '#e9c46a',

    ];
    const num = Math.floor(Math.random() * colors.length);
    const [colorShow, setColor] = useState(colors[num]);

    const colorChannge = () => {


        return (
            <div style={{ backgroundColor: colorShow, width: '100px', height: '100px' }} onClick={colorChannge}></div>
        )
    }
}
export default Boxlist;
