

const Selected = ({selectedPlayer,handleRemoveButton}) => {

    const {name,image,battingType,playerId}=selectedPlayer
    return (
        
        <div className="mt-4">
            
            <div className="flex gap-6 p-8 shadow-2xl rounded-xl ">
                <div >
                    <img className="w-8 rounded-full" src={image} alt="" />
                </div>
                <div>
                    <h3>{name}</h3>
                    <p>{battingType}</p>
                </div>
                <i onClick={()=>handleRemoveButton(playerId)} className="fa-solid fa-trash text-red-800 ml-auto "></i>
            </div>
        </div>
    );
};

export default Selected;