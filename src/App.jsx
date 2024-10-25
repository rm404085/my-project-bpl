import { useState } from "react"
import Banner from "./component/Banner/Banner"
import Card from "./component/Card/Card"
import Footer from "./component/Footer/footer"
import Header from "./component/Header/Header"
import Main from "./component/Main/Main"



function App() {
    
  // userMoney
  const [userMoney, setUsermoney] = useState(0)
//  button toggle
const [isActive , setIsactive] = useState({
  available : true,
  status :'active'
})
const [selectedPlayers, setSelectedPlayers] = useState([])


const choosePlayer = (player) => {
  if (userMoney < player.biddingPrice) {
    alert('Not enough coins to select this player!');
  } else {
    setSelectedPlayers([...selectedPlayers, player]);
    setUsermoney(userMoney - player.biddingPrice);
  }
};



  const handleUserMoney = (money) => {
        console.log(money)
    const newUserMoney = (userMoney + money);
    setUsermoney(newUserMoney);


  }

  const  handleIsActiveStatus = (status) => {
    if (status === 'available'){
      setIsactive({available : true, status :'active'})
    }
    else{
      setIsactive({available : false, status :'inactive'})
    }
  }

  
  console.log(isActive)
  return (
    <>
      
      {/* header section */}

     <Header
     userMoney={userMoney}
     
     ></Header>

     {/* banner section */}
     <Banner 
      handleUserMoney={handleUserMoney}
     
     ></Banner>
      
      {/* main section */}
      <Main
       isActive ={isActive }
      handleIsActiveStatus={handleIsActiveStatus}
      choosePlayer={choosePlayer}
      selectedPlayers={selectedPlayers}
      
      
      ></Main>
      {/* card sectionn */}

      <Card ></Card>

      {/* footer section */}
      <Footer ></Footer>

      
    </>
  )
}

export default App
