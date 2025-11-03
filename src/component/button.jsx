function button(props) {
  return (
    <>
      <button
        className={`mx-auto px-5 py-2 bg-${props.color} border border-${props.color} text-white rounded capitalize  hover:bg-white hover:text-black transition-all duration-300 `}>
        {props.name}
      </button>
    </>
  );
}
export default button;
