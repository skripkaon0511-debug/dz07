const BackgroundImage = ({ children, imageUrl }) => {
  const imageStyle = {
    backgroundImage: `url(${imageUrl})`,
    minHeight: '100vh',
    backgroundSize: 'cover',
    backgroundPosition: 'center'
  };

  return <div style={imageStyle}>{children}</div>;
};

export default BackgroundImage;