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

  const  showAvailable=()=> {
    document.getElementById('donation').classList.remove('hidden');
    document.getElementById('history').classList.add('hidden');
    
}
const showSelected =()=> {
    document.getElementById('donation').classList.add('hidden');
    document.getElementById('history').classList.remove('hidden');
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
      showAvailable={showAvailable}
      
      ></Main>
      {/* card sectionn */}

      <Card></Card>

      {/* footer section */}
      <Footer></Footer>

      
    </>
  )
}

export default App
