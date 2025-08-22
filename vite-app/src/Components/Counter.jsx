import { useEffect, useState } from "react";


const Counter = () => {
    const [count, setCount] = useState(10)
    const [sname, setSname] = useState("");
    
    const handleClick = (name) => {
        setCount(count+1)
        setSname(name)
        console.log('Click:  ', count, name);
    }

    // useEffect(()=> {
    //     console.log('Every time Rendering');
    // })

    // useEffect(()=> {
    //     console.log('First time Rendering');
    // }, [])

    // useEffect(()=> {
    //     console.log('Update time Rendering');
    // }, [count])

    // let hello = () => {
    //     if(sname != ""){
    //         return <strong>{sname}</strong>
    //     }else{
    //         return "";
    //     }
    // }

    return (
        <div>
            <h1 onMouseEnter={()=> console.log('Mouse Over Event')}>Counter Application : {count}</h1>
            {sname != "" ? <p>{sname}</p> : ""}
            {/* {hello()} */}
            <button onClick={() => handleClick("John Peter")}>Increment</button>
        </div>
    )
};

export default Counter;