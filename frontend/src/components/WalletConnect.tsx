import { BrowserProvider } from "ethers";
import { useState } from "react";


export default function WalletConnect() {

    const [address, setAddress] = useState("");

    async function connect (){
    
    
        try {
            // Check metamask connection
            if(!window.ethereum){
                alert("Meta mask not connected")
            }
    
            // Get provider and request accounts
            const provider = new BrowserProvider(window.ethereum);

            await provider.send("eth_requestAccounts", []);

            // Get signer from provider
            const signer = await provider.getSigner();
    
            // Get address from signer
            const walletAddress = await signer.getAddress();
            setAddress(walletAddress)
    
        } catch (error) {
            alert("Error occured");
            console.log(error);
        }
    }
    

    return (
        <div>
            <h3>Wallet Connect { address ? "🟩" : "" }</h3>
            
            { 
                address == "" ? 
                    (<button onClick={connect}>Connect my Wallet</button>)
                :
                (
                    <p>Address: { address }</p>
                )
            }
        </div>
    )
}