import { useRef } from "react";

const UnControlledComp = () => {
    const fnameRef = useRef();
    const lnameRef = useRef();
    const emailRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Submit");
    console.log("Fname: ", fnameRef.current.value);
    console.log("Lname: ", lnameRef.current.value);
    console.log("Email: ", emailRef.current.value);
  };
  return (
    <>
      <h2>UnControlled Component</h2>
      <form onSubmit={handleSubmit}>
        <label>Firstname: </label>
        <input type="text" ref={fnameRef} />
        <br />
        <br />
        <label>lastname: </label>
        <input type="text" ref={lnameRef} />
        <br />
        <br />
        <label>email: </label>
        <input type="text" ref={emailRef} />
        <br />
        <br />
        <button type="submit">Submit</button>
      </form>
    </>
  );
};

export default UnControlledComp;
