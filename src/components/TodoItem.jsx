import React from "react";

function TodoItem(props) {


    const [isDone, setIsDone] = React.useState(false);

    function lineThrough() {
         setIsDone((prevValue) =>{
            return !prevValue;
         });
         
    }


    return (
        <div onClick={lineThrough}>
            <li style={{ textDecoration: isDone ? 'line-through': 'none'}}>{props.text}</li>
        </div>
    )
}

export default TodoItem
