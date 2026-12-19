import { HStack, Image, Text } from '@chakra-ui/react'
import logo from '../assets/logo.png'
import ColorModeSwitch from './colorModeSwitch'

const NavBar = () => {
  return (
   <HStack justifyContent="space-between" boxShadow="md" padding="10px">
    <Image src={logo} alt="logo" boxSize="50px" />
   <ColorModeSwitch />
   </HStack>
  )
}

export default NavBar