import "./CustomBtn.css"

const CustomBtn = ({btnFunc, bgColor = "gray", txColor, clsName, children}) => {
    const styles = {
        btn: {
            backgroundColor: bgColor,
            color: txColor || 'white',
            padding: '10px 20px',
            border: 'none', 
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '16px',
            margin: '5px',
        }
    }

  return (
    <button onClick={btnFunc} style={styles.btn} className={clsName}>{children || "Click me"}</button>
  )
}

export default CustomBtn