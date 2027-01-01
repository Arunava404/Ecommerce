function Profile(){
    const name="arunava";
    const skills=["React","exprss"];
    return(
        <div>
            <h2>{name.toLocaleUpperCase()}</h2>
            <p>skill count:{skills.length}</p>
        </div>
    )
}
export default Profile