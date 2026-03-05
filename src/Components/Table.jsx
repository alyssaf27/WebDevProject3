function Table(props){

    return(
        <table>
            <TableHeader />
            <TableBody linkData={props.linkData} removeLink={props.removeLink} />
        </table>
    )
}

function TableHeader(){
    //renders our table head with appropriate columns
    return(
        <thead>
            <tr>
                <th id="Title1">Name</th>
                <th id="Title2">URL</th>
                <th id="Title3">Remove</th>
            </tr>
        </thead>
    )
}

const TableBody = (props) => {
    //renders data for our table
    //
    const rows= props.linkData.map((row,index)=>{
        return(
            <tr key={index}>
                <td>{row.name}</td>
                <td>
                    <a href={row.URL}>{row.URL}</a>
                </td>
                <td>
                    <button onClick={() => props.removeLink(index)}>Delete</button>
                </td>
            </tr>
        )
    })
    return <tbody>{rows}</tbody>;
}
export default Table
