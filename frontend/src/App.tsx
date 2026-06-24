import WalletConnect from "./components/WalletConnect";
import StakeForm from "./components/StakeForm";

function App() {
  return (
    <div>
      <h1>DeFi Staking DApp</h1>

      <WalletConnect />

      <hr />

      <StakeForm />
    </div>
  );
}

export default App;