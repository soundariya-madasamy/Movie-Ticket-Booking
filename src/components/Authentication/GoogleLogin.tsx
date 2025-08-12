import Buttons from "../../common/Button/Button.tsx";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../../Firebase.js";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle } from "@fortawesome/free-brands-svg-icons";

function GoogleLogin() {
  const [userData, setUserData] = useState({
    isLoggedIn: false,
    name: "",
    email: "",
    mobileno: "",
    password: "",
  });
  const SignIn = <FontAwesomeIcon icon={faGoogle} />;

  const handleGoogleBtn = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      console.log(result);
      const user = result.user;
      const userDetails = {
        isLoggedIn: user?.emailVerified,
        name: user?.displayName as string,
        email: user?.email as string,
        mobileno: user?.phoneNumber as string,
        password: "",
      };
      setUserData(userDetails);
      localStorage.setItem("loggedUserDetails", JSON.stringify(userDetails));
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <>
      <Buttons
        data={{
          name: "Sign in with Google",
          icon: SignIn,
          class: "full-length-button google-button",
        }}
        onClick={handleGoogleBtn}
      />
    </>
  );
}

export default GoogleLogin;
