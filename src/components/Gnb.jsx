

function Gnb() {
  const menuNames = ['home' , 'about' , 'projets' , 'contact']
  

  return (
    <>
        <nav>
            <ul className="gnb">
            {menuNames.map((menuName, i) => (
              <li key={i} className="gnb-menu">{menuName}</li>
            ))}
            
            </ul> 
        </nav>

        

      
    </>
  )
}

export default Gnb