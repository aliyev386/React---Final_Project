import { useSelector, useDispatch } from "react-redux";
import { toggleLoginPopup } from "../store/slices/placesSlice";
import { useNavigate } from "react-router";
import '../AuthPages.css'
function LoginPopup() {
    const { isLoginPopupOpen } = useSelector((state) => state.placesState);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    console.log("Popup state-i hazirda budur: ", isLoginPopupOpen);

    if (!isLoginPopupOpen) return null;

    const goToPage = (path) => {
        navigate(path);
        dispatch(toggleLoginPopup());
    }

    return (
        <div className="popup-overlay" onClick={() => dispatch(toggleLoginPopup())}>
            <div className="popup-content" onClick={(e) => e.stopPropagation()}>
                <div className="logo-and-closeBtn">
                    <img src="logo.svg" alt="" className="logo" />
                    <button className="close-btn" onClick={() => dispatch(toggleLoginPopup())}>&times;</button>
                </div>
                <h1>Making a list? Sign in to <br />
                    add your saves to trip <br />
                    you can edit or share.</h1>

                <div className="buttons">
                    <div>
                        <button className="button" onClick={() => goToPage("/login")}><img src="8944312.png" alt="" /> Sign in</button>
                    </div>

                    <div className="button2">
                        <button className="button" onClick={() => goToPage("/signup")}> <img src="748137.png" alt=""/>Sign Up</button>
                    </div>
                </div>
                <div className="footers">
                    <p>By proceeding, you agree to our <u> Terms of Use</u> and confirm <br /> you have read our <u> Privacy and Cookie Statement</u>.</p>
                    <p>This site is protected by reCAPTCHA and the Google <u> Privacy Policy </u> and <br /> <u> Terms of Service</u> apply.</p>
                </div>


            </div>
        </div>
    );
}

export default LoginPopup;