import { useRef } from "react";


const StaticList = ({item}) => {
    let h1Ref = useRef();

    const handleClick = () => {
        // console.log(h1Ref.current);
        h1Ref.current.style.border = "1px solid blue"
    }
    
    return (
        <>
            <h1 >Static List Compoenent</h1>
            <button onClick={handleClick}>Click</button>
            <li ref={h1Ref}>{item[0]}</li>
            <li>{item[1]}</li>
            <li>{item[2]}</li>
            <li>{item[3]}</li>
            <li>{item[4]}</li>
            <li >{item[5]}</li>
        </>
    )
};


export default StaticList;