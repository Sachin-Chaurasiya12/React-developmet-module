import { useState } from "react";
import Button from "./components/Button";
import Alert from "./components/Alert";


function App(){
    const [alertVisible,setAlertVisible] = useState(false);
    return (
        <div>
            {alertVisible && <Alert onClose={() => setAlertVisible(false)}>my allert</Alert>}
            <Button onClick={() => setAlertVisible(true)}>Hello World</Button>
        </div>
    )
}

export default App;