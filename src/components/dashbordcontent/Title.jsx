const Title = ({ title, description }) => {
  return (
    <div>
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-1">{description}</p>
    </div>
  );
};

export default Title;
