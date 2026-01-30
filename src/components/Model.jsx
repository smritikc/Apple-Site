import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React, { useRef, useState } from 'react'
import { ModelView } from './ModelView'
import * as THREE from 'three'
import { Canvas } from '@react-three/fiber'
import { View, OrbitControls, Environment } from '@react-three/drei'
import { models, sizes } from '../constants'

export const Model = () => {
  const [size, setSize] = useState('small')
  const [model, setModel] = useState(models[0])
  const [isAnimating, setIsAnimating] = useState(false)
  
  const cameraControlSmall = useRef()
  const cameraControlLarge = useRef()
  const small = useRef(new THREE.Group())
  const large = useRef(new THREE.Group())
  const colorContainerRef = useRef()
  const sizeContainerRef = useRef()
  
  const [smallRotation, setSmallRotation] = useState(0)
  const [largeRotation, setLargeRotation] = useState(0)

  // Title animation
  useGSAP(() => {
    gsap.to('#heading', {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: 'power3.out'
    })
    
    // Subtitle animation
    gsap.to('#model-title', {
      y: 0,
      opacity: 1,
      duration: 0.8,
      delay: 0.3,
      ease: 'power2.out'
    })
  }, [])

  // Color change animation
  const handleColorChange = (newModel) => {
    if (isAnimating || model.title === newModel.title) return
    
    setIsAnimating(true)
    
    // Color wave animation
    gsap.to(colorContainerRef.current?.children || [], {
      scale: 1.2,
      duration: 0.2,
      stagger: 0.05,
      yoyo: true,
      repeat: 1,
      ease: 'power2.inOut',
      onComplete: () => {
        setModel(newModel)
        setIsAnimating(false)
      }
    })
  }

  // Size change animation
  const handleSizeChange = (newSize) => {
    if (isAnimating || size === newSize) return
    
    setIsAnimating(true)
    
    // Bounce animation for size buttons
    gsap.to(sizeContainerRef.current?.children || [], {
      y: -10,
      duration: 0.2,
      yoyo: true,
      repeat: 1,
      ease: 'bounce.out',
      onComplete: () => {
        setSize(newSize)
        setIsAnimating(false)
      }
    })
    
    // Scale animation for model title
    gsap.to('#model-title', {
      scale: 1.1,
      duration: 0.2,
      yoyo: true,
      repeat: 1,
      ease: 'power2.inOut'
    })
  }

  return (
    <section id="model-section" className="common-padding bg-linear-to-b from-black to-gray-900">
      <div className="screen-max-width">
        <h1 id="heading" className="section-heading">
          Take a close look
        </h1>
        
        <div className="flex flex-col items-center mt-5">
          <div className="w-full h-[75vh] md:h-[90vh] overflow-hidden relative rounded-3xl bg-linear-to-br from-gray-900 to-black">
            {/* Model Views */}
            <ModelView
              index={1}
              groupRef={small}
              gsapType="view1"
              controlRef={cameraControlSmall}
              setRotationState={setSmallRotation}
              item={model}
              size={size}
            />
            
            <ModelView
              index={2}
              groupRef={large}
              gsapType="view2"
              controlRef={cameraControlLarge}
              setRotationState={setLargeRotation}
              item={model}
              size={size}
            />
            
            <Canvas
              className="w-full h-full"
              shadows
              camera={{ position: [0, 0, 5], fov: 50 }}
            >
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} intensity={1} color={model.color[1]} />
              <pointLight position={[-10, -10, -10]} intensity={0.5} color={model.color[2]} />
              
              <Environment preset="city" />
              <OrbitControls 
                enableZoom={true}
                enablePan={false}
                enableRotate={true}
                autoRotate={true}
                autoRotateSpeed={0.5}
              />
              
              <View.Port />
            </Canvas>
            
            {/* Floating info card */}
            <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm rounded-xl p-3 border border-white/10">
              <p className="text-xs text-white/80">Drag to rotate • Scroll to zoom</p>
            </div>
          </div>
          
          {/* Controls Section */}
          <div className="mx-auto w-full mt-8">
            <p 
              id="model-title"
              className="text-sm font-light text-center mb-5 opacity-0 translate-y-4"
              style={{ color: model.color[1] }}
            >
              {model.title}
            </p>
            
            <div className="flex-center gap-6">
              {/* Color Selector */}
              <div className="flex flex-col items-center">
                <p className="text-xs text-gray-400 mb-2">COLOR</p>
                <ul 
                  ref={colorContainerRef}
                  className="color-container p-2 bg-white/5 backdrop-blur-sm rounded-2xl"
                >
                  {models.map((item, i) => (
                    <li
                      key={i}
                      className={`w-8 h-8 rounded-full mx-1 cursor-pointer transition-all duration-300 transform
                        ${model.title === item.title 
                          ? 'ring-2 ring-white scale-110' 
                          : 'hover:scale-105 hover:ring-1 hover:ring-white/50'
                        }`}
                      style={{ backgroundColor: item.color[0] }}
                      onClick={() => handleColorChange(item)}
                      title={item.title}
                    />
                  ))}
                </ul>
              </div>
              
              {/* Size Selector */}
              <div className="flex flex-col items-center">
                <p className="text-xs text-gray-400 mb-2">SIZE</p>
                <div 
                  ref={sizeContainerRef}
                  className="size-btn-container bg-white/5 backdrop-blur-sm rounded-full p-1"
                >
                  {sizes.map(({ label, value }) => (
                    <button
                      key={label}
                      className={`size-btn transition-all duration-300 font-medium mx-1
                        ${size === value 
                          ? 'bg-white text-black shadow-lg scale-105' 
                          : 'bg-transparent text-white hover:bg-white/20'
                        }`}
                      onClick={() => handleSizeChange(value)}
                      disabled={isAnimating}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Color theme indicators */}
            <div className="flex justify-center gap-4 mt-6">
              {model.color.map((color, index) => (
                <div
                  key={index}
                  className="w-4 h-4 rounded-full transition-transform duration-300 hover:scale-125"
                  style={{ backgroundColor: color }}
                  title={`Theme color ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Model