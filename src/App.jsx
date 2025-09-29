import './App.css'
import Header from './components/Header'
import Footer from './components/footer'
import Card from './components/card'
import dbProducts from "./dbProducts.json"

import gojowakanahood from "./assets/gojowakanahood.png"
import konMuffler from "./assets/932f1aa55d60204ddb4594b038b5d4da.jpg"
import botchinoJersey from "./assets/botch.jpg"


const imageMap = {
  gojowakanahoodImg: gojowakanahood ,
  konMufflerImg: konMuffler ,
  botchinoJerseyImg: botchinoJersey
}

function App() {

  return (
    <>
      <Header />
      
      <div className='card-warp' >
        {dbProducts.map(product => (
        <Card 
        key={product.productId}
        imgSrc={imageMap[product.imgUrl] }
        productName={product.productName}
        price={product.price}
        />
        ))}
        
      </div>

      <Footer />

    </>
  )
}


export default App
