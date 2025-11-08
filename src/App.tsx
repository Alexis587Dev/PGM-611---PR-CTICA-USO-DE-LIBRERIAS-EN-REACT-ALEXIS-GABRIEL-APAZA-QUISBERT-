import {useEffect, useState} from 'react'
import {Entity, Scene} from 'aframe-react'
import './App.css'
import Lobster from './components/Lobster';

function App() {

  const [srcImage, setSrcImage] = useState("/images/toronto-urban-architecture-aerial-view.jpg");
  const [isClicked, setIsClicked] = useState(false);
  const showDataPlace = () => {
    setSrcImage("/images/shot-panoramic-composition-living-room.jpg")
  }

  useEffect(()=>{
    const sky = document.querySelector('a-sky');
    if(sky){
      sky.addEventListener('click', ()=>{
        showDataPlace();
        setIsClicked(true)
      })
    }
  }, [])

  return (
    <>
      <Scene>
        <Entity
          primitive = "a-sky"
          src = {srcImage}
          rotation = "0 -90 0"
        />
        <Entity
          primitive = "a-camera"
          rotation = "0 1.6 0"
        >
          <Entity primitive = "a-cursor" />
        </Entity>       
        <Entity
          text = {{
            value: 'Hola papu',
            align: 'center',
            width: 6,
            color: 'Tomato'
          }}
          position={{ x: 0, y: 3, z: -3 }}
        />
        {isClicked && <Lobster srcImage="/images/blue_lobster_jumpscare.jpeg"></Lobster>}
      </Scene>
    </>
  )
}

export default App
