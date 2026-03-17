import { useState } from "react";
import ChildComponent from "./ChildComponent";

const ParentComponent = () => {
    const [text, setText] = useState("");

    const handleTextChange = (newText) => {
        setText(newText);
    } 

    return (
        <div>
            <h1>Parent Component</h1>
            <p>Text: {text}</p>
            <ChildComponent onTextChange={handleTextChange}></ChildComponent>
        </div>
    )
}

export default ParentComponent;