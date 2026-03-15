import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'

import MoneyDetails from '../MoneyDetails'
import TransactionItem from '../TransactionItem'

import './index.css'

const transactionTypeOptions = [
  {
    optionId: 'INCOME',
    displayText: 'Income',
  },
  {
    optionId: 'EXPENSES',
    displayText: 'Expenses',
  },
]

class MoneyManager extends Component {
  state = {
    titleInput: '',
    amountInput: '',
    optionId: transactionTypeOptions[0].optionId,
    transactionsList: [],
  }

  onChangeTitle = event => {
    this.setState({titleInput: event.target.value})
  }

  onChangeAmount = event => {
    this.setState({amountInput: event.target.value})
  }

  onChangeType = event => {
    this.setState({optionId: event.target.value})
  }

  addTransaction = event => {
    event.preventDefault()

    const {titleInput, amountInput, optionId} = this.state

    if (titleInput === '' || amountInput === '') {
      return
    }

    const newTransaction = {
      id: uuidv4(),
      title: titleInput,
      amount: parseInt(amountInput),
      type: optionId,
    }

    this.setState(prevState => ({
      transactionsList: [...prevState.transactionsList, newTransaction],
      titleInput: '',
      amountInput: '',
      optionId: transactionTypeOptions[0].optionId,
    }))
  }

  deleteTransaction = id => {
    const {transactionsList} = this.state
    const updatedList = transactionsList.filter(each => each.id !== id)

    this.setState({transactionsList: updatedList})
  }

  getIncome = () => {
    const {transactionsList} = this.state
    let income = 0

    transactionsList.forEach(each => {
      if (each.type === 'INCOME') {
        income += each.amount
      }
    })

    return income
  }

  getExpenses = () => {
    const {transactionsList} = this.state
    let expenses = 0

    transactionsList.forEach(each => {
      if (each.type === 'EXPENSES') {
        expenses += each.amount
      }
    })

    return expenses
  }

  render() {
    const {titleInput, amountInput, optionId, transactionsList} = this.state

    const income = this.getIncome()
    const expenses = this.getExpenses()
    const balance = income - expenses

    return (
      <div className="app-container">
        <div className="top-container">
          <h1>Hi, Richard</h1>
          <p>
            Welcome back to your <span>Money Manager</span>
          </p>
        </div>

        <MoneyDetails balance={balance} income={income} expenses={expenses} />

        <div className="bottom-container">
          <form className="transaction-form" onSubmit={this.addTransaction}>
            <h1>Add Transaction</h1>

            <label htmlFor="title">TITLE</label>
            <input
              id="title"
              type="text"
              placeholder="TITLE"
              value={titleInput}
              onChange={this.onChangeTitle}
            />

            <label htmlFor="amount">AMOUNT</label>
            <input
              id="amount"
              type="number"
              placeholder="AMOUNT"
              value={amountInput}
              onChange={this.onChangeAmount}
            />

            <label htmlFor="type">TYPE</label>
            <select id="type" value={optionId} onChange={this.onChangeType}>
              {transactionTypeOptions.map(each => (
                <option key={each.optionId} value={each.optionId}>
                  {each.displayText}
                </option>
              ))}
            </select>

            <button type="submit">Add</button>
          </form>

          <div className="history-container">
            <h1>History</h1>

            <ul className="history-list">
              <li className="table-header">
                <p>Title</p>
                <p>Amount</p>
                <p>Type</p>
                <p />
              </li>

              {transactionsList.map(each => (
                <TransactionItem
                  key={each.id}
                  details={each}
                  deleteTransaction={this.deleteTransaction}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }
}

export default MoneyManager
