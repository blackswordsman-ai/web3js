require('dotenv').config();
const {Web3} = require('web3'); // Import the web3 module

async function sendEther() {
  const providerUrl = process.env.WEB3_PROVIDER_URL;
  const provider = new Web3.providers.HttpProvider(providerUrl); // Connect to local blockchain (Ganache)
  const web3 = new Web3(provider);


  const transact = await web3.eth.sendTransaction({
    from:"0x193097280C6cD59E482217ec98772fa6D576777E", // sender address
    to:"0x8c648229baF378e1DAc8A2bEd248CAcF75a34f42",
    value:web3.utils.toWei("10","ether") // 1 ether
  })
  console.log(transact);
}

sendEther();