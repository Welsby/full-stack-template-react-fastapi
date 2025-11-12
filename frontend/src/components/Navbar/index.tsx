import {
  Box,
  Flex,
  HStack,
  IconButton,
  Button,
  useDisclosure,
  Stack,
  Link,
  Heading,
} from "@chakra-ui/react"
import { Menu, X } from "lucide-react" // Lucide's hamburger & close icons
const Links = ["Home", "Features", "About", "Contact"]

const NavLink = ({ children }: { children: React.ReactNode }) => (
  <Link
    px={3}
    py={2}
    rounded="md"
    _hover={{
      textDecoration: "none",
      bg: "gray.100",
    }}
    href="#"
  >
    {children}
  </Link>
)

export default function Navbar() {
  const { open, onOpen, onClose } = useDisclosure()

  return (
    <Box bg="gray.900" px={6} shadow="sm" position="sticky" top="0" zIndex="10">
      <Flex h={16} alignItems="center" justifyContent="space-between">
        <Heading size="md">MyApp</Heading>

        <IconButton
          size="md"
          aria-label="Open Menu"
          display={{ md: "none" }}
          onClick={open ? onClose : onOpen}
        >
          {open ? <X /> : <Menu />}
        </IconButton>

        <HStack gap={6} display={{ base: "none", md: "flex" }}>
          {Links.map((link) => (
            <NavLink key={link}>{link}</NavLink>
          ))}
        </HStack>

        <HStack gap={4} display={{ base: "none", md: "flex" }}>
          <Button colorScheme="blue" size="sm">
            Sign In
          </Button>
          <Button variant="outline" size="sm">
            Sign Up
          </Button>
        </HStack>
      </Flex>

      {open && (
        <Box pb={4} display={{ md: "none" }}>
          <Stack as="nav" gap={4}>
            {Links.map((link) => (
              <NavLink key={link}>{link}</NavLink>
            ))}
            <Button colorScheme="blue" size="sm">
              Sign In
            </Button>
            <Button variant="outline" size="sm">
              Sign Up
            </Button>
          </Stack>
        </Box>
      )}
    </Box>
  )
}
