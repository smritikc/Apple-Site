import { View } from '@react-three/drei'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef} from 'react'

export const ModelView = ({ 
  index, 
  gsapType, 
  groupRef, 
  setRotationState, 
  item, 
  size 
}) => {
  const viewRef = useRef()
  
  useGSAP(() => {
    // Initial entrance animation
    gsap.fromTo(
      `#${gsapType}`,
      {
        x: index === 1 ? -100 : 100, // Slide from left/right
        opacity: 0,
        scale: 0.8,
      },
      {
        x: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: 'power3.out',
        delay: index * 0.2,
      }
    )
    
    // Continuous subtle rotation
    gsap.to(groupRef.current.rotation, {
      y: '+=6.28', // One full rotation
      duration: 20,
      repeat: -1,
      ease: 'none',
      onUpdate: () => {
        if (setRotationState) {
          setRotationState(groupRef.current.rotation.y)
        }
      }
    })
    
    // Pulse animation on color change
    if (item) {
      gsap.to(`#${gsapType}`, {
        scale: 1.05,
        duration: 0.3,
        yoyo: true,
        repeat: 1,
        ease: 'power2.inOut',
      })
    }
  }, [item])
  
  // Size change animation
  useGSAP(() => {
    if (size) {
      gsap.to(groupRef.current.scale, {
        x: size === 'small' ? 0.8 : 1,
        y: size === 'small' ? 0.8 : 1,
        z: size === 'small' ? 0.8 : 1,
        duration: 0.5,
        ease: 'back.out(1.7)',
      })
    }
  }, [size])
  
  return (
    <View
      ref={viewRef}
      index={index}
      id={gsapType}
      className={`w-full h-full absolute top-0 left-0 transition-opacity duration-300
        ${index === 2 ? 'opacity-0 -translate-x-full' : 'opacity-100 translate-x-0'}`}
    >
      {/* Model content will be rendered here */}
    </View>
  )
}