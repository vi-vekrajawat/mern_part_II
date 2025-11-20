import { useSelector } from "react-redux"

function Info(){
    const user = useSelector((state)=>state.dataUser.userInfo)
    return<>
    <p>User Information ("Logged User details")</p>
    <span className="text-dark">Email : {user?.email} </span>
    <br />
    <span>  name : {user.name}</span>
    <br />
    <span>
        Your Token : {user.token}
    </span>
    </>
}

export default Info