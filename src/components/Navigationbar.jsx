import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { Link } from "react-router-dom";
import Form from "react-bootstrap/Form";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../redux/reducers/themeSlice";

const Navigationbar = () => {
	const dispatch = useDispatch();
	const theme = useSelector((state) => state.theme.mode);
	const carts = useSelector((state) => state.cart.items);
	const cartCount = carts.length;


	// const toggleMode = () => {
	// 	dispatch(toggleTheme());
	// };

	return (
		<Navbar expand="lg" className="bg-body-tertiary">
			<Container>
				<Navbar.Brand to="/" as={Link}>
					GMC-Homes
				</Navbar.Brand>
				<Navbar.Toggle aria-controls="basic-navbar-nav" />
				<Navbar.Collapse id="basic-navbar-nav">
					<Nav className="me-auto">
						<Nav.Link to="/" as={Link}>
							Home
						</Nav.Link>
						<Nav.Link to="/about" as={Link}>
							About
						</Nav.Link>
						<Nav.Link to="/services" as={Link}>
							Services
						</Nav.Link>
						<Nav.Link to="/products" as={Link}>
							Products
						</Nav.Link>
						<Nav.Link to="/blog" as={Link}>
							Blog
						</Nav.Link>
						<Nav.Link to="/contact" as={Link}>
							Contact
						</Nav.Link>
						<NavDropdown title="More" id="basic-nav-dropdown">
							<NavDropdown.Item href="#action/3.1">
								Download
							</NavDropdown.Item>
							<NavDropdown.Item href="#action/3.2">
								Gallery
							</NavDropdown.Item>
							<NavDropdown.Item href="#action/3.3">
								Appointment
							</NavDropdown.Item>
							<NavDropdown.Divider />
							<NavDropdown.Item href="#action/3.4">
								Free Stuff
							</NavDropdown.Item>
						</NavDropdown>

					</Nav>
						<Form.Check // prettier-ignore
							type="switch"
							id="custom-switch"
							label="Theme"
							checked={theme === 'dark'}
							onChange={() => dispatch(toggleTheme())}
						/>

						<div className=" ms-3">
							<Link to="/carts">Cart: {cartCount}</Link>
						</div>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
};

export default Navigationbar;
