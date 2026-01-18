import {MouseEvent, useState} from "react";
function Listgroup({items,heading,onSelectItem}) {
    const handleevent = (event) => console.log(event)
    const [selectedindex,setSelectedIndex] = useState(-1);
    return (
        <>
            <h1>{heading}</h1>
            {items.length == 0 && <p>No items found</p>}
            <ul className="list-group">     
            {items.map((item, index) => (
                <li className={
                    selectedindex === index ? 
                    "list-group-item active" :
                    "list-group-item"
                }
            key={item}
                onClick={() => {
                    setSelectedIndex(index); 
                    onSelectItem(item) }
                }
                >{item}</li>
            ))}
            </ul>
        </>
    );
}
export default Listgroup;