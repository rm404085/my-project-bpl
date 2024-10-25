import { useEffect, useState } from "react";


const Main = ({handleIsActiveStatus,isActive,showAvailable }) => {

    const [players, setPlayers] = useState([])

    useEffect(() => {

        fetch('bpl.json')
        .then(res => res.json())
        .then(data => setPlayers(data));
    }, [])


    return (
        <div className="m-8">
            <div className="flex justify-between">
                <div>
                    <h2 className="font-bold">Available Players</h2>
                </div>
                <div className="flex gap-2">
                    <button onClick={() =>handleIsActiveStatus('available')} className={`${isActive.available ? "btn bg-green-600  ":"btn" }`}>Available</button>
                    <button onClick={() =>handleIsActiveStatus('selected')} className={`${isActive.available?"btn":"btn bg-green-600" }`}>Selected (0)</button>
                </div>
            </div>
            <div className="mt-7 grid md:grid-cols-3 gap-10 ">
               {

                players.map((player, idx) => <div key={idx} className="card card-compact bg-base-100 w-72 shadow-xl">
                    <figure >
                      <img
                        className="w-[250px] h-[200px] p-2 rounded-3xl "
                        src={player.image}
                        alt="Player" />
                    </figure>
                    <div className="card-body">
                       <div className="flex gap-3 ml-4">
                       <i className="fa-solid fa-user"></i>
                        <h3 className="font-bold ">{player.name}</h3>
                       </div>
                       <div className='flex justify-between'>
                       <div className="flex gap-2 p-4">
                       <i className="fa-solid fa-flag"></i>
                       <h5 className="text-xs text-gray-400">{player.country}</h5>
                       </div>
                       <div>
                        <button className="btn">{player.role}</button>
                        
                       </div>
                       
                       </div>
                       <hr />
                       <h3 className="font-bold ml-4">Rating</h3>
                       <div className="ml-4 flex justify-between">
                        <p className="text-xs text-gray-300">{player.battingType}</p>
                        <p className="text-xs text-gray-300">{player.bowlingType}</p>
                       </div>

                       <div className="flex justify-between items-center ml-4">
                        <p className="text-xs font-bold">Price:${player.biddingPrice}</p>
                        <button className="btn text-xs">Choose Player</button>
                       </div>

                      </div>
                    
                  </div>)
               }
            </div>

        </div>
    );
};

export default Main;