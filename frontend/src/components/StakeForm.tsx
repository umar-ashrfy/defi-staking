import { useState } from "react";
import {
  BrowserProvider,
  Contract,
  parseEther
} from "ethers";

import { tokenAbi } from "../contracts/tokenAbi";
import { stakingAbi } from "../contracts/stakingAbi";

import {
  TOKEN_ADDRESS,
  STAKING_ADDRESS
} from "../contracts/addresses";

export default function StakeForm() {
  const [amount, setAmount] = useState("");

  const stakeTokens = async () => {
    try {
      const provider =
        new BrowserProvider(window.ethereum);

      const signer =
        await provider.getSigner();

      const tokenContract =
        new Contract(
          TOKEN_ADDRESS,
          tokenAbi,
          signer
        );

        const user = await signer.getAddress();

        console.log("User:", user);
        
        const balance =
          await tokenContract.balanceOf(user);
        
        console.log(
          "Token Balance:",
          balance.toString()
        );
        
        const allowance =
          await tokenContract.allowance(
            user,
            STAKING_ADDRESS
          );
        
        console.log(
          "Allowance:",
          allowance.toString()
        );

      const stakingContract =
        new Contract(
          STAKING_ADDRESS,
          stakingAbi,
          signer
        );

      console.log("Approving...");

      const approveTx =
        await tokenContract.approve(
          STAKING_ADDRESS,
          parseEther(amount)
        );

      await approveTx.wait();

      console.log("Approved");

      console.log("Staking...");

      const stakeTx =
        await stakingContract.stakeTokens(
          parseEther(amount)
        );

      await stakeTx.wait();

      console.log("Staked");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Stake Tokens</h2>

      <input
        value={amount}
        onChange={(e) =>
          setAmount(e.target.value)
        }
        placeholder="Amount"
      />

      <button onClick={stakeTokens}>
        Stake
      </button>
    </div>
  );
}