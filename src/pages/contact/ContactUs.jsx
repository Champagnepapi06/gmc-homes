import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

const ContactUs = () => {
	// create a state variable to hold the form data
	const [email, setEmail] = useState("");
    const [emailError, setEmailError] = useState("");
	const [name, setName] = useState("");
    const [nameError, setNameError] = useState("");
    const [phoneError, setPhoneError] = useState("");
	const [phone, setPhone] = useState("");
	const [subject, setSubject] = useState("");
	const [message, setMessage] = useState("");

	const [formInput, setFormInput] = useState({
		email: "",
		name: "",
		phone: "",
		subject: "",
		message: "",
	});

	// handle form input changes
	const handleInputChange = (e) => {
		const { name, value } = e.target;
		setFormInput({
			...formInput,
			[name]: value,
		});
	};

	// clear form data
	const clearForm = () => {
		setEmail("");
		setName("");
		setPhone("");
		setSubject("");
		setMessage("");
	};

    // handle form validation
    const validateForm = () => {
        let isValid = true;

        if (!email.includes("@")) {
            setEmailError("Please enter a valid email address.");
            isValid = false;
        } else {
            setEmailError("");
            isValid = true;
    
        }

        if (name.length < 5 || name.length > 50) {
            setNameError("Name must be between 5 and 50 characters.");
            isValid = false;
        } else {
            setNameError("");
           isValid = true;
        }

        return isValid;
    }

	// handle form submission
	const handleSubmit = () => {
		// create an object to hold the form data
		const formData = {
			fullName: name,
			emailAddress: email,
			PhoneNumber: phone,
			contactSubject: subject,
			contactMessage: message,
		};

		// submit data to the server
		console.log("Form submitted with data:", formData);

		// submit success, clear the form
		clearForm();
		// show success message
	};

	return (
		<div className="container mt-5">
			<h1 className="text-center text-primary mb-5">Contact Us Today!</h1>

			<div>
				<Form onSubmit={handleSubmit}>
					<Form.Group className="mb-3" controlId="email">
						<Form.Label>Email address</Form.Label>
						<Form.Control
							type="email"
							name="email"
							placeholder="Enter email"
							value={formInput.email}
							onChange={(meObj) => handleInputChange(meObj)}
						/>
                        {emailError && <Form.Text className="text-danger">{emailError}</Form.Text>}
						<Form.Text className="text-muted">
							We'll never share your email with anyone else.
						</Form.Text>
					</Form.Group>

					<Form.Group className="mb-3" controlId="name">
						<Form.Label>Your Name</Form.Label>
						<Form.Control
							type="text"
							placeholder="Enter your full name"
							value={name}
							onChange={(e) => setName(e.target.value)}
						/>
                        {nameError && <Form.Text className="text-danger">{nameError}</Form.Text>}
					</Form.Group>

					<Form.Group className="mb-3" controlId="phone">
						<Form.Label>Your Phone Number</Form.Label>
						<Form.Control
							type="tel"
							placeholder="Enter your phone number"
							value={phone}
							onChange={(e) => setPhone(e.target.value)}
						/>
					</Form.Group>

					<Form.Group className="mb-3" controlId="subject">
						<Form.Label>Subject</Form.Label>
						<Form.Control
							type="text"
							placeholder="Enter subject"
							value={subject}
							onChange={(e) => setSubject(e.target.value)}
						/>
					</Form.Group>

					<Form.Group className="mb-3" controlId="message">
						<Form.Label>message</Form.Label>
						<Form.Control
							as="textarea"
							rows={6}
							placeholder="Enter your message"
							value={message}
							onChange={(e) => setMessage(e.target.value)}
						/>
					</Form.Group>

					<Button variant="primary" type="submit">
						Submit
					</Button>
				</Form>
			</div>
		</div>
	);
};

export default ContactUs;
