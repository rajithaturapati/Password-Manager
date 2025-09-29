import './index.css'

const PasswordItem = props => {
  const {details, showPasswords, onDeletePassword} = props
  const {id, website, username, password} = details

  const onDelete = () => {
    onDeletePassword(id)
  }

  return (
    <li className="password-item">
      <p className="initial">{website[0].toUpperCase()}</p>
      <div className="details">
        <p className="website">{website}</p>
        <p className="username">{username}</p>
        {showPasswords ? (
          <p className="password">{password}</p>
        ) : (
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
            alt="stars"
            className="stars"
          />
        )}
      </div>
      <button
        type="button"
        className="delete-btn"
        onClick={onDelete}
        data-testid="delete"
      >
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
          alt="delete"
          className="delete-icon"
        />
      </button>
    </li>
  )
}

export default PasswordItem
