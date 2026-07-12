import { Outlet }from "react-router-dom";
import FloatingHelp from "./FloatingHelp";

const Layout = () => {

    return (

        <>

            <Outlet />

            <FloatingHelp />

        </>

    );

};

export default Layout;