import { Link } from 'react-router-dom'
import Navbar from 'react-bootstrap/Navbar'
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import { useAddTaskModal } from '../hooks/useAddTaskModal'

export default function Header() {
  const { openModal, renderModal } = useAddTaskModal()
  return (
    <header className="bg-matrixBg border-b border-matrixGreen shadow-crt font-code">
      {renderModal()}
      <Navbar collapseOnSelect expand="lg" className="bg-matrixBg px-4">
        <Container fluid className="flex justify-between items-center">
          
          {/* Brand */}
          <Navbar.Brand
            as={Link}
            to="/"
            className="text-matrixBright animate-glow tracking-widest"
          >
            [ TASKFLOW LITE ]
          </Navbar.Brand>

          {/* Mobile Toggle */}
          <Navbar.Toggle
            aria-controls="responsive-navbar-nav"
            className="border border-matrixGreen text-matrixGreen"
          />

          {/* Navigation */}
          <Navbar.Collapse id="responsive-navbar-nav">
            <Nav className="me-auto flex gap-4 text-sm">
                <Nav.Link key="Home" as={Link} to="/" className="text-matrixGreen hover:text-matrixBright uppercase transition-all duration-200">
                  Home
                </Nav.Link>
                <Nav.Link 
                  onClick={openModal} 
                  className="text-matrixGreen hover:text-matrixBright uppercase transition-all duration-200">
                  + New
                </Nav.Link>
                <Nav.Link key="about" as={Link} to="/About" className="text-matrixGreen hover:text-matrixBright uppercase transition-all duration-200">
                  About
                </Nav.Link>
            </Nav>

            {/* User Section */}
            <Nav className="text-xs">
              <Navbar.Text className="text-matrixDim">
                <span className="text-matrixBright">User:</span>{' '}
                <Link
                  id='userName'
                  to="/login"
                  className="text-matrixGreen hover:text-matrixBright underline decoration-dotted"
                >
                  Mauro Nunes
                </Link>
              </Navbar.Text>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  )
}
