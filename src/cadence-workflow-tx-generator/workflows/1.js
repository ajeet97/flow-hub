module.exports = {
    steps: [
        {
            app: 'FungibleToken',
            action: 'withdraw',
            token: 'FlowToken',
            account: 'self',
            amount: 100, // user input for first step
            outputType: 'FlowToken.Vault'
        },
        {
            app: 'IncrementFi.LiquidStaking',
            action: 'stake',
            inputType: 'FlowToken.Vault',
            outputType: 'stFlowToken.Vault',
        },
        {
            app: 'FungibleToken',
            action: 'deposit',
            token: 'stFlowToken',
            account: 'self',
            inputType: 'stFlowToken.Vault',
            outputType: 'FungibleToken.Vault'
        }
    ]
}