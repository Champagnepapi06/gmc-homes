import React from 'react'
import HomeCard from './HomeCard'
import homes from '../../mockdata/homes'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import './Product.css'

const Products = () => {
  const theme = useSelector((state) => state.theme.mode);
  const navigate = useNavigate();
  const styles = {
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '20px',
      padding: '40px'
    }
  }

  const handleOpenDetails = (homeId) => {
    navigate(`/homedetails/${homeId}`);
  }

  return (
    <div className={theme === 'light' ? 'lightStyle' : 'darkStyle'}>
        <h1 className='text-primary mt-3' >Our Awesome Home Listen</h1>

        <div style={styles.grid}>
          {homes.map((home) => (
            <HomeCard home={home} func={() => handleOpenDetails(home.id)}/>
          ))}
        </div>
    </div>
  )
}

export default Products