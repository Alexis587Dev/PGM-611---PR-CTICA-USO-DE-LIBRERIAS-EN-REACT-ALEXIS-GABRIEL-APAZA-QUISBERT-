import React from "react";
import { Entity } from "aframe-react";
import type { LobsterBoxProps } from "../interfaces/LobsterPropsInterface";

const Lobster: React.FC<LobsterBoxProps> = ({srcImage}) => {
    return (
      <>
        <Entity position={{ x: 0, y: 2, z: -3 }}>

          <Entity
            text = {{
              value: 'Dato curioso.\nLos cangrejos herradura son los animales mas longevos en el planeta y los mas utilizados en investigacion medicinal debido a su sangre.\nPor cierto, mire atras',
              align: 'center',
              width: 6,
              color: 'Tomato'
            }}
            position={{ x: 0, y: 0, z: 0.01 }}
          />
        </Entity>
        <Entity position={{ x: 0, y: 2, z: 3 }} rotation={{ x: 0, y: 180, z: 0 }}>

          <Entity
            geometry={{ primitive: 'plane', width: 6, height: 3 }}
            material={{ src: `url(${srcImage})` }}
          />
        </Entity>
      </>

      
        
    )
}
export default Lobster;