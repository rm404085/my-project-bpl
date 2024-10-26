import { useState } from "react";
import Banner from "./component/Banner/Banner";
import Card from "./component/Card/Card";
import Footer from "./component/Footer/footer";
import Header from "./component/Header/Header";
import Main from "./component/Main/Main";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  // Initial state declarations
  const [userMoney, setUserMoney] = useState(0);
  const [isActive, setIsActive] = useState({
    available: true,
    status: "active",
  });
  const [selectedPlayers, setSelectedPlayers] = useState([]);
  const maxPlayers = 6;

  // Function to show a toast notification
  const handleShowToast = () => {
    toast("Success! Operation completed.");
  };

  // Function to remove a player
  const handleRemoveButton = (id) => {
    setSelectedPlayers(
      selectedPlayers.filter((selectedPlayer) => selectedPlayer.playerId !== id)
    );
  };

  // Function to add a player
  const handleAddButton = () => {
    if (selectedPlayers.length >= maxPlayers) {
      alert("Maximum of 6 players can be selected");
      return;
    }
  };

  // Function to choose a player with validation
  const choosePlayer = (player) => {
    const isExist = selectedPlayers.find(
      (p) => p.playerId === player.playerId
    );

    if (isExist) {
      toast("Player already exists");
      return;
    }

    if (userMoney < player.biddingPrice) {
      alert("Not enough coins to select this player!");
    } else {
      setSelectedPlayers([...selectedPlayers, player]);
      setUserMoney(userMoney - player.biddingPrice);
    }
  };

  // Function to handle user money
  const handleUserMoney = (money) => {
    const newUserMoney = userMoney + money;
    setUserMoney(newUserMoney);
  };

  // Function to handle active/inactive status
  const handleIsActiveStatus = (status) => {
    setIsActive({
      available: status === "available",
      status: status === "available" ? "active" : "inactive",
    });
  };

  return (
    <>
      {/* Toast Container */}
      
      <ToastContainer />
      {/* Header Section */}
      <Header userMoney={userMoney} />

      {/* Banner Section */}
      <Banner handleUserMoney={handleUserMoney}
              handleShowToast={handleShowToast}
              
       />

      {/* Main Section */}
      <Main
        isActive={isActive}
        handleIsActiveStatus={handleIsActiveStatus}
        choosePlayer={choosePlayer}
        selectedPlayers={selectedPlayers}
        handleRemoveButton={handleRemoveButton}
        handleAddButton={handleAddButton}
       
        
      />

      {/* Card Section */}
      <Card />

      {/* Footer Section */}
      <Footer />
    </>
  );
}

export default App;
