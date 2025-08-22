const DynamicList = ({item}) => {
    return (
        <>
            <h2>Dynamic Component</h2>
            {
                item.map((ele, index)=> (
                    <li key={index}>{ele}</li>
                ))
            }
        </>
    )
};

export default DynamicList;