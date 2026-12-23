const MyButton = () => {
  let click = 0;
  function handleClick () {
    alert("button Clicked");
    click++;
    console.log("Button Clicked:", click);
  }
  return (
    <div>
      <p>Click on the button</p>
      <h2>Button Clicked: {click}</h2>
      <button onClick ={handleClick}>Click Me</button>
    </div>
  );
};

export default MyButton
