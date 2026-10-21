'use client'

import { useEffect, useRef  } from "react"
import * as THREE from 'three'
import gsap from 'gsap'
import styles from './Cube.module.scss'


const Cube = () => {
  const boxRef = useRef<HTMLDivElement>(null)

   useEffect( ()=>{
        if(!boxRef.current){
          return
        }

        const scene = new THREE.Scene() // 3d 공간 만들기
        const camera = new THREE.PerspectiveCamera( // 카메라 보는 시점 만들기
          75, // 얼마나 넓게 볼 것이가
          300 / 200 , // 화면의 가로 비율, 세로 비율
          0.1, // 여기보다 가까운 곳은 안보이게
          1000 // 여기보다 먼 곳도 안보이게
        )
        camera.position.z = 4

        const cube = new THREE.Mesh(
          
        )
        scene.add(cube)

        gsap.to( cube.rotation, {
             x:Math.PI * 2,
             y:Math.PI * 2,
             duration : 5,
             repeat : -1,
             ease : 'none'
        } )

       
   },[])
  return (
    <div ref={boxRef} />
      
    
  )
}

export default Cube
