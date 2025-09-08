require('dotenv').config();
const{ Web3} = require('web3'); // Import the web3 module

async function connect() {
    const providerUrl = process.env.WEB3_PROVIDER_URL;
    const provider = new Web3.providers.HttpProvider(providerUrl); // Connect to local blockchain (Ganache)
    const web3 = new Web3(provider);
    // console.log(web3);

    // to fetch accounts
    const accounts = await web3.eth.getAccounts();
    // console.log('Accounts:', accounts);
    console.log('First Account:', accounts[0]);
    // to fetch balance
    const balanceWie = await web3.eth.getBalance(accounts[0]);
    console.log('Balance in Wei:', balanceWie);
    // convert the balance to ether

    const balanceEther = web3.utils.fromWei(balanceWie, 'ether');
    console.log('Balance in Ether:', balanceEther);
    // convert the balance back to wei
    const balanceWie2 = await web3.utils.toWei(balanceEther, 'ether');
    console.log('Balance in Wei:', balanceWie2);
   

}

connect();