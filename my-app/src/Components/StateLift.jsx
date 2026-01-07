function StateLift({ setLift }){
    return(
        <div>
            <p>Lift teste</p>
            <input type="text" placeholder="teste lift" className="text-black" onChange={(e) => setLift(e.target.value)} />
        </div>
    );
}

export default StateLift;