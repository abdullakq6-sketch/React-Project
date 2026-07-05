import 'tailwindcss'
import Button from './Button';
function Footer(props) {
    const footerStyle = {
        border: '2px solid black',
        backgroundColor: 'pink',
        fontsize: '30px',
    };
  return (
    <div>
      <h1 style={footerStyle}>Footer</h1>
      <h2>{props.name}</h2>
      <p className='text-3xl'>tailwindcss</p>
      <Button title="Downlond My CV" />
    </div>
  )
}

export default Footer
