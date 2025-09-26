import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import CustomBtn from '../../components/CustomBtn'

const HomePage = () => {
  const navigate = useNavigate();

  const theme = useSelector((state) => state.theme.mode);

  const handleExplore = () => {
    navigate('/products')
  }
  
  const handleServices = () => {
    navigate('/services')
  }

  return (
    <main className='container mt-5' style={{backgroundColor: theme === 'light' ? '#fff' : '#333', color: theme === 'light' ? '#000' : '#fff', minHeight: '80vh', padding: '20px', borderRadius: '8px'}}>
        <h1 className='text-primary m-3'>Welcome to GMC Homes page</h1>

        <p style={{color: theme === 'light' ? '#07c23cff' : '#fff'}}>Explore our services, products, and latest blogs to enhance your home experience.</p>
        <p className=''>Discover how we can help you create the perfect living</p>
        <p>{theme === 'light' ? 'light' : 'dark'}</p>

        <div>
          <CustomBtn btnFunc={handleExplore} bgColor='blue'>Explore</CustomBtn>
          <CustomBtn btnFunc={handleServices}>Our Services</CustomBtn>
        </div>
    </main>
  )
}

export default HomePage