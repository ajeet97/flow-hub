// import { useFlowCurrentUser, Connect, useFlowQuery } from "@onflow/react-sdk"
import WalletConnect from "./WalletConnect";

export default function SideBar({ children }) {
    // const { user } = useFlowCurrentUser()

    const addNewBlock = () => { }

    return (
        <div style={{ display: "flex", height: "100vh" }}>
            <aside className='sidebar'>
                <div className='header'>
                    <WalletConnect />
                    {/* {user?.loggedIn && <p>Welcome, {user.addr}!</p>} */}
                </div>
                <div className='menu'>
                    <ul style={{ listStyle: "none", padding: 0 }}>
                        <li style={{ marginBottom: "12px" }}>
                            <button onClick={addNewBlock}>New Block</button>
                        </li>
                    </ul>
                </div>
            </aside>

            {children}
        </div>
    );
}

// const btnStyle = {
//     width: "100%",
//     padding: "8px 12px",
//     textAlign: "left",
//     background: "white",
//     border: "1px solid #e5e7eb",
//     borderRadius: "6px",
//     cursor: "pointer",
// };
