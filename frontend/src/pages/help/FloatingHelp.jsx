import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

const FloatingHelp = () => {

    const navigate = useNavigate();
    const location = useLocation();

    if (location.pathname === "/help") {
        return null;
    }

    return (

        <button

            onClick={() => navigate("/help")}

            style={{

                position: "fixed",

                bottom: "20px",

                right: "20px",

                width: "60px",

                height: "60px",

                borderRadius: "50%",

                border: "none",

                fontSize: "28px",

                fontWeight: "bold",

                cursor: "pointer",

                zIndex: 9999,

                boxShadow:
                    "0 4px 10px rgba(0,0,0,0.3)"

            }}

        >
            ?
        </button>

    );

};

export default FloatingHelp;