import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import CustomBtn from '../../components/CustomBtn';

function HomeCard({home, func}) {
    const { title, image, description, price } = home || {};
  return (
    <Card style={{ width: '18rem' }} onClick={func}>
      <Card.Img variant="top" src={image || "https://macdonaldhighlands.com/wp-content/uploads/2020/03/MAcdonald-highlands-vegas-view-2-1.jpg"} />
      <Card.Body>
        <Card.Title>{title || "Card Title"}</Card.Title>
        <Card.Text>
          {description || "This is a brief description of the home. It provides an overview of the features and amenities available."}
        </Card.Text>
         <Card.Title>{price || "$0.00"}</Card.Title>
        <CustomBtn>Buy Now</CustomBtn>
      </Card.Body>
    </Card>
  );
}

export default HomeCard
