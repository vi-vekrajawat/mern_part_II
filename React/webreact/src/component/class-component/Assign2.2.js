import { useState } from "react"

function Assign23() {
    const [friend, setFriend] = useState(["mangilal", "changilal", "tillu guru", "ramnarayan"])

    const addFriend = () => {
        const userName = prompt("Enter name")
        setFriend([...friend, userName])
    }
    const showName = (event) => {
        if (event.target.tagName == 'LI') {
            alert(event.target.textContent)
        }
    }
    const deleteName = (event) => {
        const inpName = prompt("enter name")
        setFriend(friend.filter((f) => f !== inpName))
    }
    return <>
        <p> Dynamic Friend List with add and delete operation. All friends name show in unordered list. When user click on any list item show name in alert box;</p>
        <button onClick={addFriend}>Add Frinend</button>
        <button onClick={deleteName}>Delete Frined</button>
        <ul onClick={showName}>
            {friend.map((data, index) => { return <li key={index} >{data}</li> })}
        </ul>
    </>
}

export default Assign23