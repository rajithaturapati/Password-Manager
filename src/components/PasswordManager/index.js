import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import PasswordItem from '../PasswordItem'
import './index.css'

class PasswordManager extends Component {
  state = {
    website: '',
    username: '',
    password: '',
    passwordsList: [],
    searchInput: '',
    showPasswords: false,
  }

  onChangeWebsite = event => this.setState({website: event.target.value})

  onChangeUsername = event => this.setState({username: event.target.value})

  onChangePassword = event => this.setState({password: event.target.value})

  onChangeSearch = event => this.setState({searchInput: event.target.value})

  onToggleShow = () =>
    this.setState(prevState => ({showPasswords: !prevState.showPasswords}))

  onAddPassword = event => {
    event.preventDefault()
    const {website, username, password} = this.state
    if (website !== '' && username !== '' && password !== '') {
      const newPassword = {
        id: uuidv4(),
        website,
        username,
        password,
      }
      this.setState(prevState => ({
        passwordsList: [...prevState.passwordsList, newPassword],
        website: '',
        username: '',
        password: '',
      }))
    }
  }

  onDeletePassword = id => {
    this.setState(prevState => ({
      passwordsList: prevState.passwordsList.filter(each => each.id !== id),
    }))
  }

  render() {
    const {
      website,
      username,
      password,
      passwordsList,
      searchInput,
      showPasswords,
    } = this.state

    const filteredPasswords = passwordsList.filter(each =>
      each.website.toLowerCase().includes(searchInput.toLowerCase()),
    )

    return (
      <div className="app-container">
        {/* App Logo */}
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
          alt="app logo"
          className="app-logo"
        />

        <div className="passwords-container">
          {/* Add New Password Section */}
          <form className="form-container" onSubmit={this.onAddPassword}>
            <h1 className="form-heading">Add New Password</h1>
            <div className="input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                alt="website"
                className="input-icon"
              />
              <input
                type="text"
                value={website}
                onChange={this.onChangeWebsite}
                placeholder="Enter Website"
                className="input"
              />
            </div>
            <div className="input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                alt="username"
                className="input-icon"
              />
              <input
                type="text"
                value={username}
                onChange={this.onChangeUsername}
                placeholder="Enter Username"
                className="input"
              />
            </div>
            <div className="input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                alt="password"
                className="input-icon"
              />
              <input
                type="password"
                value={password}
                onChange={this.onChangePassword}
                placeholder="Enter Password"
                className="input"
              />
            </div>
            <button type="submit" className="add-btn">
              Add
            </button>
          </form>

          {/* Passwords List Section */}
          <div className="passwords-list-container">
            <div className="header">
              <h1 className="heading">
                Your Passwords <span>{passwordsList.length}</span>
              </h1>
              <div className="search-container">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                  alt="search"
                  className="search-icon"
                />
                <input
                  type="search"
                  value={searchInput}
                  onChange={this.onChangeSearch}
                  placeholder="Search"
                  className="search-input"
                />
              </div>
            </div>

            <hr />

            <div className="show-passwords">
              <input
                type="checkbox"
                id="showPasswords"
                onChange={this.onToggleShow}
              />
              <label htmlFor="showPasswords">Show Passwords</label>
            </div>

            {filteredPasswords.length === 0 ? (
              <div className="no-passwords">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
                  alt="no passwords"
                  className="no-passwords-img"
                />
                <p>No Passwords</p>
              </div>
            ) : (
              <ul className="passwords-list">
                {filteredPasswords.map(each => (
                  <PasswordItem
                    key={each.id}
                    details={each}
                    showPasswords={showPasswords}
                    onDeletePassword={this.onDeletePassword}
                  />
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    )
  }
}

export default PasswordManager
