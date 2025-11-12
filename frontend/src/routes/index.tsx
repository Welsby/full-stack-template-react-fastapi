import { createFileRoute } from '@tanstack/react-router'
import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  Stack,
  Image,
} from '@chakra-ui/react'
import Navbar from '../components/Navbar' // ✅ Adjust path as needed

export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent() {
  const sectionBg = 'gray.800'
  const featureBg = 'gray.700'

  return (
    <Box as="main" minH="100vh" bg={sectionBg}>
      {/* ✅ Navbar at the top */}
      <Navbar />

      <Container maxW="container.lg" py={{ base: 8, md: 16 }}>
        {/* 🌟 Hero Section */}
        <Stack
          direction={{ base: 'column', md: 'row' }}
          gap={8}
          align="center"
          justify="space-between"
          bg={featureBg}
          p={8}
          rounded="2xl"
          shadow="md"
        >
          <Box flex="1">
            <Heading as="h1" size="2xl" mb={4}>
              Your Product, Elevated
            </Heading>
            <Text fontSize="lg" mb={6}>
              Build your next big thing with speed and simplicity. Combine robust backend APIs with a beautiful front-end built using Chakra UI.
            </Text>
            <Stack direction={{ base: 'column', sm: 'row' }} gap={4}>
              <Button colorScheme="blue" size="lg">
                Get Started
              </Button>
              <Button variant="outline" size="lg">
                Learn More
              </Button>
            </Stack>
          </Box>

          {/* 🖼️ Fake placeholder image */}
          <Box flex="1" display="flex" justifyContent="center">
            <Image
              src="https://placehold.co/600x400?text=Product+Screenshot"
              alt="Product screenshot placeholder"
              rounded="lg"
              shadow="xl"
            />
          </Box>
        </Stack>

        {/* 💡 Features Section */}
        <Box mt={20} bg={featureBg} p={10} rounded="2xl" shadow="md">
          <Heading as="h2" size="xl" textAlign="center" mb={12}>
            Why Choose Us
          </Heading>
          <Stack
            direction={{ base: 'column', md: 'row' }}
            gap={10}
            textAlign="center"
          >
            <Box p={6} rounded="xl" bg={sectionBg} shadow="sm">
              <Heading size="md" mb={2}>
                ⚡ Lightning Fast
              </Heading>
              <Text>
                Built for performance — minimal code, maximum output.
              </Text>
            </Box>
            <Box p={6} rounded="xl" bg={sectionBg} shadow="sm">
              <Heading size="md" mb={2}>
                🎨 Fully Themed
              </Heading>
              <Text>
                Easily customise colours, fonts and layout to match your brand.
              </Text>
            </Box>
            <Box p={6} rounded="xl" bg={sectionBg} shadow="sm">
              <Heading size="md" mb={2}>
                📱 Responsive Design
              </Heading>
              <Text>
                Looks great on phones, tablets and desktops right out of the box.
              </Text>
            </Box>
          </Stack>
        </Box>

        {/* 🚀 Call to Action Section */}
        <Box mt={20} textAlign="center" bg={featureBg} p={10} rounded="2xl" shadow="md">
          <Heading as="h3" size="lg" mb={4}>
            Ready to get started?
          </Heading>
          <Button colorScheme="blue" size="lg">
            Sign Up Now
          </Button>
        </Box>
      </Container>
    </Box>
  )
}

export default RouteComponent
