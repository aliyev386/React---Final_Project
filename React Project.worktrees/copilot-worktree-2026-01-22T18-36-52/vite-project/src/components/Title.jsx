import { useDispatch } from "react-redux";
import { toggleLoginPopup } from "../store/slices/placesSlice";
import { useNavigate } from "react-router";
import { captureOwnerStack } from "react";
import Login from "./Login";
import { useSelector } from "react-redux";
function Title() {
  const { isUserLoggedIn } = useSelector((state) => state.placesState);
  const navigate = useNavigate();

  return (
    <>
      <div className='Title'>
        <img src="/wordmark.svg" alt="" className='titleImg' />
        <div className='titleButtons'>
          <button className='button'>Rewards</button>
          <button className='button'>Discover</button>
          <button className='button'>Review</button>
          <button className='button'>Forums</button>
        </div>
        <div className='LanguageAndLoginBtn'>
          <button className='languagebtn'>
            <img src="/internet.png" alt="" />
            <span className='divider'></span>
            <span className='txt'>
              USD
            </span>
          </button>
          <button className='signInBtn' onClick={(e) => {
            if (!isUserLoggedIn) {
              navigate('/login')
            }
            else {
              navigate('/profile')
            }
          }}>{isUserLoggedIn ? "Profile" : "Sign In" }</button>
        </div>
      </div>
    </>
  )
}

export default Title
